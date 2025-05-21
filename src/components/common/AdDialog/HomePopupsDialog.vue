<template>
  <van-dialog
    v-model:show="show"
    :show-confirm-button="false"
    :close-on-click-overlay="canCloseOnOverlay"
    :overlay="!isMinimized && !isOpacity"
    class-name="ad-modal"
    ref="adDialogRef"
    :class="{
      'minimized-dialog': isMinimized,
      'is-opacity': isOpacity,
      'is-hidden': isMinimized && !isVisible
    }"
    @closed="handleDialogClosed"
  >
    <div
      v-if="currentPopUp"
      class="ad-content"
      :class="{ 'ad-content-minimized': isMinimized }"
      :key="currentIndex"
      ref="contentRef"
    >
      <component
        :is="getPopupComponent(currentPopUp.name)"
        :popup-data="currentPopUp"
        v-model:canClose="popupCanClose"
        ref="popupContentRef"
        @click="handleClick"
        @close="handleClose"
        :class="{ 'popup-minimized': isMinimized }"
        :is-minimized="isMinimized"
        v-drag="{
          enabled: isMinimized,
          snapEnabled: true,
          scaleFactor: scaleFactor,
          position: position,
          onClick: handleClick,
          onDragEnd: onDragEnd
        }"
      />
    </div>
  </van-dialog>
  <div v-if="false" class="debug-info">
    <div>isVisible: {{ isVisible }}</div>
    <div>isMinimized: {{ isMinimized }}</div>
    <div>isScaling: {{ isScaling }}</div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onUnmounted, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { useHomeNewStore } from '@/stores/home-new'
import { useAppsFlyerStore } from '@/stores/appsFlyer'
import { POPUP_NAMES, AD_DIALOG_STORAGE_KEYS } from '@/constants/enums'
import { ROUTES } from '@/constants/routes'
import gsap from 'gsap'
// 导入自定义缩放Composable
import useElementScale from '@/composables/useElementScale'

// 导入弹窗内容组件
import AdDialogContentType0 from './AdDialogContentType_0.vue'
import AdDialogContentType1 from './AdDialogContentType_1.vue'
import AdDialogContentType2 from './AdDialogContentType_2.vue'
import AdDialogContentType3 from './AdDialogContentType_3.vue'
import AdDialogContentTypeFirst1000 from './AdDialogContentType_First1000.vue'
import AdDialogContentTypePromotionsOff from './AdDialogContentType_PromotionsOff.vue'
import AdDialogContentTypeCombinedCoupon from './AdDialogContentType_CombinedCoupon.vue'
import AdDialogContentTypePayLaterAccountGive from './AdDialogContentType_PayLaterAccountGive.vue'
import AdDialogContentTypePayLaterAccountPay from './AdDialogContentType_PayLaterAccountPay.vue'
import AdDialogContentTypeAllPopups from './AdDialogContentType_AllPopups.vue'

// 获取store和router
const { isApp, packageName } = useAppsFlyerStore()
const homeNewStore = useHomeNewStore()
const router = useRouter()

// 弹窗类型与组件的映射
const POPUP_COMPONENTS = {
  [POPUP_NAMES.FREE_1000]: AdDialogContentType0,
  [POPUP_NAMES.FIRST_2000]: AdDialogContentType1,
  [POPUP_NAMES.FREE_TRAIL]: AdDialogContentType2,
  [POPUP_NAMES.BUY_ONE_GET_ONE]: AdDialogContentType3,
  [POPUP_NAMES.FIRST_1000]: AdDialogContentTypeFirst1000,
  [POPUP_NAMES.PROMOTIONS_OFF]: AdDialogContentTypePromotionsOff,
  [POPUP_NAMES.COMBINED_COUPON]: AdDialogContentTypeCombinedCoupon,
  [POPUP_NAMES.PAY_LATER_ACCOUNT_GIVE]: AdDialogContentTypePayLaterAccountGive,
  [POPUP_NAMES.PAY_LATER_ACCOUNT_PAY]: AdDialogContentTypePayLaterAccountPay
}

// 弹窗类型对应的最小化位置配置
const POPUP_POSITIONS = {
  [POPUP_NAMES.FREE_1000]: { x: -35, y: 300 },
  [POPUP_NAMES.FIRST_2000]: { x: -35, y: 300 },
  [POPUP_NAMES.FREE_TRAIL]: { x: -35, y: 300 },
  [POPUP_NAMES.BUY_ONE_GET_ONE]: { x: -35, y: 300 },
  [POPUP_NAMES.FIRST_1000]: { x: -50, y: 300 },
  [POPUP_NAMES.PROMOTIONS_OFF]: { x: -35, y: 300 },
  [POPUP_NAMES.COMBINED_COUPON]: { x: -35, y: 300 },
  [POPUP_NAMES.PAY_LATER_ACCOUNT_GIVE]: { x: -35, y: 300 },
  [POPUP_NAMES.PAY_LATER_ACCOUNT_PAY]: { x: -5, y: 480 },
  default: { x: -35, y: 300 } // 默认位置
}

// 弹窗类型映射配置
const POPUP_TYPE_MAP = {
  [POPUP_NAMES.FREE_1000]: {
    name: POPUP_NAMES.FREE_1000,
    linkType: 0,
    link: ROUTES.ADD_CHALLENGE
  },
  [POPUP_NAMES.FIRST_2000]: {
    name: POPUP_NAMES.FIRST_2000,
    linkType: 0,
    link: ROUTES.ADD_CHALLENGE
  },
  [POPUP_NAMES.FREE_TRAIL]: {
    name: POPUP_NAMES.FREE_TRAIL,
    linkType: 0,
    link: ROUTES.FREE_TRIAL
  },
  [POPUP_NAMES.BUY_ONE_GET_ONE]: {
    name: POPUP_NAMES.BUY_ONE_GET_ONE,
    linkType: 0,
    link: ROUTES.ADD_CHALLENGE,
    query: {
      type: POPUP_NAMES.BUY_ONE_GET_ONE
    }
  },
  [POPUP_NAMES.FIRST_1000]: {
    name: POPUP_NAMES.FIRST_1000,
    linkType: 0,
    link: ROUTES.ADD_CHALLENGE,
    query: {
      type: POPUP_NAMES.FIRST_1000,
      balance: 1000
    }
  },
  [POPUP_NAMES.PROMOTIONS_OFF]: {
    name: POPUP_NAMES.PROMOTIONS_OFF,
    linkType: 0,
    link: ROUTES.ADD_CHALLENGE,
    query: {
      type: POPUP_NAMES.PROMOTIONS_OFF
    }
  },
  [POPUP_NAMES.COMBINED_COUPON]: {
    name: POPUP_NAMES.COMBINED_COUPON,
    linkType: 0,
    link: ROUTES.PROMOTIONS,
    query: {
      type: POPUP_NAMES.COMBINED_COUPON
    }
  },
  [POPUP_NAMES.PAY_LATER_ACCOUNT_GIVE]: {
    name: POPUP_NAMES.PAY_LATER_ACCOUNT_GIVE,
    linkType: 0,
    link: ROUTES.PAY_LATER,
    query: {
      type: POPUP_NAMES.PAY_LATER_ACCOUNT_GIVE
    }
  },
  [POPUP_NAMES.PAY_LATER_ACCOUNT_PAY]: {
    name: POPUP_NAMES.PAY_LATER_ACCOUNT_PAY,
    linkType: 0,
    link: ROUTES.PAY_LATER,
    query: {
      type: POPUP_NAMES.PAY_LATER_ACCOUNT_PAY
    }
  }
}

// 响应式状态
const show = ref(false)
const popUps = ref([])
const currentIndex = ref(0)
const popupCanClose = ref(false)
const popupContentRef = ref(null)
const contentRef = ref(null) // 内容元素引用
const adDialogRef = ref(null)
const scaleFactor = ref(0.2)
const isOpacity = ref(false)
// 拖动相关状态 - 简化为单一坐标
const position = ref({ x: 0, y: 0 })

// 初始化缩放Composable
const {
  isMinimized,
  isScaling,
  lastPosition,
  isVisible,
  scaleOut: elementScaleOut,
  scaleIn: elementScaleIn,
  setLastPosition
} = useElementScale({
  initialOptions: {
    toScale: scaleFactor.value, // 目标缩放比例
    fromScale: 1, // 初始缩放比例
    // 不设置默认位置，每次缩放时动态传入
    transformOrigin: '0% 0%', // 变换原点统一为左上角
    duration: 0.5, // 动画持续时间
    scrollVisibilityOptions: {
      enabled: true,
      containerSelector: '.scroll-wrapper',
      threshold: 30,
      hideDelay: 150
    },
    onScaleEnd: (direction, pos) => {
      if (direction === 'out') {
        // 缩小完成
        position.value = { ...pos }
      } else {
        // 恢复完成
        position.value = { x: 35, y: 800 }
      }
    }
  }
})

// 会话存储相关方法
const getLastViewedIndex = () => {
  const lastIndex = sessionStorage.getItem(AD_DIALOG_STORAGE_KEYS.LAST_INDEX)
  return lastIndex ? parseInt(lastIndex) : 0
}

const saveCurrentIndex = index => {
  sessionStorage.setItem(AD_DIALOG_STORAGE_KEYS.LAST_INDEX, index)
}

const markPopupsAsFinished = () => {
  sessionStorage.setItem(AD_DIALOG_STORAGE_KEYS.FINISH_FLAG, 'true')
}

// 计算属性
const currentPopUp = computed(() => {
  if (currentIndex.value === undefined) return false
  return popUps.value[currentIndex.value]
})

const canCloseOnOverlay = computed(() => popupCanClose.value)

// 根据弹窗name获取对应的组件
// const getPopupComponent = name => POPUP_COMPONENTS[name] || null
// 所有弹窗组件
const getPopupComponent = name => AdDialogContentTypeAllPopups

// 获取弹窗数据
const fetchPopUps = async () => {
  if (show.value) return

  try {
    const popUpsList = homeNewStore.homeData.popUps
    if (popUpsList?.length) {
      popUps.value = popUpsList.map(type => POPUP_TYPE_MAP[type] || null).filter(Boolean)
      if (!popUps.value.length) {
        return
      }

      const isFinished = sessionStorage.getItem(AD_DIALOG_STORAGE_KEYS.FINISH_FLAG) === 'true'
      currentIndex.value = getLastViewedIndex()

      if (currentIndex.value >= popUps.value.length) {
        markPopupsAsFinished()
        sessionStorage.removeItem(AD_DIALOG_STORAGE_KEYS.LAST_INDEX)
        currentIndex.value = 0
      }

      // show.value = true
      // // 如果已经查看过全部弹窗，直接以缩小状态显示
      // if (isFinished) {
      //   isOpacity.value = true
      //   // 使用 nextTick 确保弹窗元素已经渲染完成
      //   nextTick(() => {
      //     adDialogPopOut()
      //   })
      // }

      // 如果已经查看过全部弹窗，不显示弹窗
      if (isFinished) {
        return
      }
      show.value = true
    }
  } catch (error) {
    console.error('Failed to fetch pop-ups:', error)
  }
}

// 监听 homeNewStore 中的 popUps 数据变化
watch(
  () => homeNewStore.homeData.popUps,
  newPopUps => {
    const canShow = !isApp || (isApp && packageName === 'proptrader.version100')
    if (newPopUps?.length && canShow) {
      fetchPopUps()
    }
  },
  { immediate: true }
)

// vDrag指令的onDragEnd回调函数，记录最终拖拽位置
const onDragEnd = pos => {
  console.log('拖拽结束，最终位置:', pos)
  // 使用Composable的方法更新位置
  setLastPosition(pos)
  // 更新位置状态
  position.value = { ...pos }
}

// 弹窗缩放相关方法 - 使用Composable
const adDialogPopOut = () => {
  // 获取内容元素
  const contentElement = popupContentRef.value?.$el

  if (!contentElement) {
    console.warn('缩小失败: 内容元素不存在')
    return
  }

  // 根据当前弹窗类型获取对应的位置
  const popupType = currentPopUp.value?.name
  // const targetPosition = POPUP_POSITIONS[popupType] || POPUP_POSITIONS.default
  const targetPosition = { x: -5, y: 450 }

  console.log('当前弹窗类型及目标位置:', {
    type: popupType,
    position: targetPosition
  })

  console.log('开始缩小弹窗，元素状态:', {
    transform: contentElement.style.transform,
    computed: window.getComputedStyle(contentElement).transform,
    position: position.value,
    lastPosition: lastPosition.value
  })

  // 调用Composable方法执行缩小，传入当前弹窗类型对应的位置
  const success = elementScaleOut(contentElement, {
    defaultPosition: targetPosition,
    transformOrigin: '0% 0%' // 统一变换原点为左上角
  })

  if (success) {
    console.log('缩小操作已启动，目标位置:', targetPosition)
  } else {
    console.warn('缩小操作未能启动')
  }
}

// 恢复到原来的位置 - 使用Composable
const adDialogPopIn = () => {
  // 获取内容元素
  const contentElement = popupContentRef.value?.$el

  if (!contentElement) {
    console.warn('放大失败: 内容元素不存在')
    return
  }

  console.log('开始放大弹窗，元素状态:', {
    transform: contentElement.style.transform,
    computed: window.getComputedStyle(contentElement).transform,
    position: position.value
  })

  // 调用Composable方法执行放大
  const success = elementScaleIn(contentElement)

  if (success) {
    console.log('放大操作已启动')
  } else {
    console.warn('放大操作未能启动')
  }
}

// 事件处理方法
const handleClose = () => {
  // adDialogPopOut()
  show.value = false
  markPopupsAsFinished()
}

const handleClick = () => {
  // 仅当处于最小化状态时，触发子组件的点击处理方法
  // if (isMinimized.value) {
  //   popupContentRef.value?.handleMinimizedClick()
  // }

  if (isMinimized.value) {
    adDialogPopIn()
  }
}

const handleDialogClosed = () => {
  // 如果是缩小状态，不执行下一轮弹窗逻辑
  if (isMinimized.value) {
    return
  }

  // if (currentIndex.value < popUps.value.length - 1) {
  //   saveCurrentIndex(currentIndex.value + 1)
  //   currentIndex.value++
  //   popupCanClose.value = false
  //   show.value = true
  // } else {
  //   adDialogPopOut()
  //   markPopupsAsFinished()
  // }
  // 无论还有没有更多弹窗，都标记为已完成并不再显示下一个弹窗
  markPopupsAsFinished()
  sessionStorage.removeItem(AD_DIALOG_STORAGE_KEYS.LAST_INDEX)
}

watch(isMinimized, newVal => {
  if (newVal) {
    isOpacity.value = false
  }
})

// 生命周期钩子
onMounted(() => {})

onUnmounted(() => {
  // 清理由Composable管理的动画 - 已在Composable中处理
})
</script>

<style lang="scss" scoped>
.ad-content {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  transform-origin: 0% 0%; /* 统一变换原点为左上角 */
}

.ad-content-minimized {
  display: flex;
  width: 100%;
  height: 100%;
  transform-origin: 0% 0%; /* 统一变换原点为左上角 */
  will-change: transform, opacity;
  backface-visibility: hidden;
  pointer-events: auto;
  touch-action: none; /* 防止触摸设备上的默认行为 */
}

:deep(.popup-minimized) {
  position: absolute; /* 使用绝对定位 */
  top: 0; /* 确保靠上 */
  left: 0; /* 确保靠左 */
  z-index: 2001;
  cursor: move; /* 改为move光标 */
  overflow: visible;
  transform-origin: 0% 0%; /* 统一变换原点为左上角 */
  transform: translateZ(0);

  // pointer-events: auto;
  pointer-events: none !important;
  user-select: none; /* 防止拖动时选中文本 */

  .close-btn {
    display: none;
  }

  .bg-element {
    display: none;
  }
}

.debug-info {
  position: fixed;
  top: 10px;
  left: 10px;
  z-index: 2002;
  padding: 10px;
  background: rgb(0 0 0 / 70%);
  color: white;
  border-radius: 4px;
  font-size: 12px;
  line-height: 1.5;
}
</style>

<style lang="scss">
.ad-dialog-container {
  position: relative;
  z-index: 2001;
  width: 100%;
  height: 70vh;
  background-color: red;
}

.ad-modal {
  position: relative;
  top: 50% !important;
  z-index: 2001;
  display: flex;
  align-items: center;
  width: 100% !important;
  height: 100%;
  margin: 0;

  // max-width: calc(100% - 40px) !important;
  max-width: 100% !important;
  background-color: transparent !important;
  pointer-events: auto;
  overflow: visible !important;
  transform: translateZ(0); // 强制使用GPU加速

  &.is-hidden {
    opacity: 0;
    visibility: hidden;
    transition:
      opacity 0.2s ease,
      visibility 0.2s ease;
  }

  &.minimized-dialog {
    position: absolute; // 改用absolute定位
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none; // 确保整个弹窗容器允许点击穿透
    overflow: visible;

    // 确保容器在最小化时不会干扰内容定位
    .van-dialog__content {
      width: 100%;
      height: 100%;
      background-color: transparent;
      overflow: visible;
      pointer-events: none; // 允许点击穿透到内容以外的区域
      will-change: transform;
      transform: none;

      // 确保内部实际内容区域可接收点击
      .ad-content {
        position: relative;
        width: 100%;
        height: 100%;
        pointer-events: none; // 确保ad-content也允许点击穿透

        // 只有实际的弹窗内容可以接收点击
        > * {
          pointer-events: auto; // 只有实际内容区域接收点击
          position: relative; // 确保内容保持在正确的层级
          z-index: 2001; // 保持内容在最上层
        }
      }
    }

    &:not(.is-hidden) {
      opacity: 1;
      visibility: visible;
      transition:
        opacity 0.2s ease,
        visibility 0.2s ease;
    }
  }

  .van-dialog__content {
    position: relative;
    width: 100%;
    height: 100%;
    background-color: transparent;
    pointer-events: auto;
    overflow: visible;
  }

  .van-dialog__footer {
    display: none;
  }

  .van-dialog__indicator {
    width: 6px;
    height: 6px;
    background-color: rgb(255 255 255 / 40%);
    border: 1px solid rgb(0 0 0 / 10%);
    opacity: 1;
    border-radius: 50%;
    transition: all 0.3s;

    &--active {
      background-color: $primary-color;
    }
  }
}

.is-opacity {
  opacity: 0;
}
</style>
