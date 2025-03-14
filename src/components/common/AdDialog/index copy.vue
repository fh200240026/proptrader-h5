<template>
  <van-dialog
    v-model:show="show"
    :show-confirm-button="false"
    :close-on-click-overlay="canCloseOnOverlay"
    :overlay="!isMinimized"
    class-name="ad-modal"
    :class="{ 'minimized-dialog': isMinimized }"
    @closed="handleDialogClosed"
  >
    <div v-if="currentPopUp" class="ad-content" :key="currentIndex">
      <component
        :is="getPopupComponent(currentPopUp.name)"
        :popup-data="currentPopUp"
        v-model:canClose="popupCanClose"
        ref="popupContentRef"
        @click="handleClick"
        @close="handleClose"
        :class="{ 'popup-minimized': isMinimized }"
        :is-minimized="isMinimized"
        :style="isMinimized ? dragStyle : {}"
      />
    </div>
  </van-dialog>
</template>

<script setup>
import { ref, computed, watch, onUnmounted, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useHomeNewStore } from '@/stores/home-new'
import { useAppsFlyerStore } from '@/stores/appsFlyer'
import { POPUP_NAMES, AD_DIALOG_STORAGE_KEYS } from '@/constants/enums'
import { ROUTES } from '@/constants/routes'
import gsap from 'gsap'
import { useDraggable } from 'vue-draggable-plus'

// 导入弹窗内容组件
import AdDialogContentType0 from './AdDialogContentType_0.vue'
import AdDialogContentType1 from './AdDialogContentType_1.vue'
import AdDialogContentType2 from './AdDialogContentType_2.vue'
import AdDialogContentType3 from './AdDialogContentType_3.vue'
import AdDialogContentTypeFirst1000 from './AdDialogContentType_First1000.vue'
import AdDialogContentTypePromotionsOff from './AdDialogContentType_PromotionsOff.vue'
import AdDialogContentTypeCombinedCoupon from './AdDialogContentType_CombinedCoupon.vue'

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
  [POPUP_NAMES.COMBINED_COUPON]: AdDialogContentTypeCombinedCoupon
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
  }
}

// 响应式状态
const show = ref(false)
const popUps = ref([])
const currentIndex = ref(0)
const popupCanClose = ref(false)
const popupContentRef = ref(null)
const isMinimized = ref(false)
const windowHeight = ref(window.innerHeight)

// 拖动相关状态
const position = ref({ x: 0, y: 0 })
const dragStyle = ref({})

// 初始化拖动功能
const initDraggable = () => {
  if (!popupContentRef.value || !popupContentRef.value.$el) return

  const element = popupContentRef.value.$el

  // 缩放因子
  const scaleFactor = 0.25

  // 获取视口尺寸
  const viewportWidth = window.innerWidth
  const viewportHeight = window.innerHeight

  // 获取弹窗元素实际尺寸
  const popupRect = element.getBoundingClientRect()

  // 注意：当transform scale应用后，getBoundingClientRect会返回缩放后的视觉尺寸
  // 由于我们直接使用已缩放的元素尺寸，所以不需要再次应用缩放因子
  const elementWidth = popupRect.width
  const elementHeight = popupRect.height

  let isDragging = false
  let hasMoved = false
  let startX = 0
  let startY = 0
  let initialPosX = 0
  let initialPosY = 0

  // 拖动的最小移动阈值（像素）
  const moveThreshold = 5

  // 将超出范围的位置调整到边界内
  const adjustPosition = (x, y) => {
    const padding = 10 // 边缘安全距离
    let newX = x
    let newY = y

    // 边界检查 - 使用绝对坐标，确保不超出屏幕
    // 注意：由于transform的原点和坐标系问题，直接使用x, y坐标比较

    // 左边界检查
    if (newX < padding) {
      newX = padding
    }

    // 右边界检查 - 考虑元素宽度
    if (newX + elementWidth > viewportWidth - padding) {
      newX = viewportWidth - elementWidth - padding
    }

    // 上边界检查
    if (newY < padding) {
      newY = padding
    }

    // 下边界检查 - 考虑元素高度
    if (newY + elementHeight > viewportHeight - padding) {
      newY = viewportHeight - elementHeight - padding
    }

    return { x: newX, y: newY }
  }

  const onMouseDown = e => {
    // 只有在最小化状态下才允许拖动
    if (!isMinimized.value) return

    // 阻止事件冒泡和默认行为
    e.stopPropagation()
    e.preventDefault()

    // 记录开始位置
    startX = e.clientX || (e.touches && e.touches[0].clientX) || 0
    startY = e.clientY || (e.touches && e.touches[0].clientY) || 0

    // 获取元素实际位置 - 直接从DOM获取当前位置
    const rect = element.getBoundingClientRect()
    initialPosX = rect.left
    initialPosY = rect.top

    // 标记拖动开始，但尚未确定是拖动还是点击
    isDragging = true
    hasMoved = false

    // 添加移动和释放事件监听
    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseup', onMouseUp)
    document.addEventListener('touchmove', onMouseMove, { passive: false })
    document.addEventListener('touchend', onMouseUp)
  }

  const onMouseMove = e => {
    if (!isDragging) return

    e.preventDefault()

    // 获取当前鼠标/触摸位置
    const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0
    const clientY = e.clientY || (e.touches && e.touches[0].clientY) || 0

    // 计算移动距离
    const deltaX = Math.abs(clientX - startX)
    const deltaY = Math.abs(clientY - startY)

    // 判断是否达到拖动阈值
    if (deltaX > moveThreshold || deltaY > moveThreshold) {
      hasMoved = true
    }

    // 如果已确认为拖动意图，则更新位置
    if (hasMoved) {
      // 计算新位置 - 直接基于初始位置和移动距离
      const newX = initialPosX + (clientX - startX)
      const newY = initialPosY + (clientY - startY)

      // 调整位置确保在视口内
      const adjustedPos = adjustPosition(newX, newY)

      // 转换为CSS transform使用的坐标
      // 由于我们直接在屏幕坐标系中移动元素，需要计算与初始定位的偏移
      const initialX = position.value.x
      const initialY = position.value.y

      // 获取当前元素位置与初始定位的差值
      const offsetX = adjustedPos.x - initialPosX + initialX
      const offsetY = adjustedPos.y - initialPosY + initialY

      // 更新位置状态
      position.value = { x: offsetX, y: offsetY }
      updateDragStyle()

      // 记录最新位置，用于下一次move事件
      startX = clientX
      startY = clientY
      initialPosX = adjustedPos.x
      initialPosY = adjustedPos.y
    }
  }

  const onMouseUp = e => {
    if (!isDragging) return

    // 判断用户意图：如果几乎没有移动，则视为点击
    if (!hasMoved) {
      handleClick(e)
    }

    isDragging = false
    hasMoved = false
    document.removeEventListener('mousemove', onMouseMove)
    document.removeEventListener('mouseup', onMouseUp)
    document.removeEventListener('touchmove', onMouseMove)
    document.removeEventListener('touchend', onMouseUp)
  }

  // 添加事件监听
  element.addEventListener('mousedown', onMouseDown)
  element.addEventListener('touchstart', onMouseDown, { passive: false })

  // 返回清理函数
  return () => {
    element.removeEventListener('mousedown', onMouseDown)
    element.removeEventListener('touchstart', onMouseDown)
    document.removeEventListener('mousemove', onMouseMove)
    document.removeEventListener('mouseup', onMouseUp)
    document.removeEventListener('touchmove', onMouseMove)
    document.removeEventListener('touchend', onMouseUp)
  }
}

// 更新拖动样式
const updateDragStyle = () => {
  dragStyle.value = {
    transform: `translate(${position.value.x}px, ${position.value.y}px) scale(0.25)`,
    transformOrigin: '0% 50%',
    zIndex: 2001
  }
}

// 监听最小化状态变化
watch(isMinimized, newValue => {
  if (newValue) {
    // 不需要在这里初始化拖动，因为已经在动画完成后初始化了
    // setTimeout(() => {
    //   initDraggable()
    //   updateDragStyle()
    // }, 100)
  } else {
    // 重置位置
    position.value = { x: 0, y: 0 }
    dragStyle.value = {}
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
const getPopupComponent = name => POPUP_COMPONENTS[name] || null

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

      if (sessionStorage.getItem(AD_DIALOG_STORAGE_KEYS.FINISH_FLAG) === 'true') {
        return
      }

      currentIndex.value = getLastViewedIndex()

      if (currentIndex.value >= popUps.value.length) {
        markPopupsAsFinished()
        sessionStorage.removeItem(AD_DIALOG_STORAGE_KEYS.LAST_INDEX)
        currentIndex.value = 0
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

// 弹窗缩放相关方法
const adDialogPopOut = () => {
  try {
    // 确保内容组件存在
    if (!popupContentRef.value || !popupContentRef.value.$el) {
      return
    }

    // 设置缩放状态
    isMinimized.value = true

    // 更新当前窗口高度
    windowHeight.value = window.innerHeight

    // 缩放因子
    const scaleFactor = 0.25

    // 获取实际内容元素
    const contentElement = popupContentRef.value.$el

    // 计算初始位置 - 放在屏幕左侧中部
    const initialX = 10 // 距离左侧10px
    const initialY = Math.floor(
      window.innerHeight / 3 // 放在屏幕上方1/3处
    )

    // 执行缩放动画
    gsap.to(contentElement, {
      duration: 0.5,
      x: initialX,
      y: initialY,
      scale: scaleFactor,
      zIndex: 2001,
      ease: 'power2.out',
      force3D: true,
      transformOrigin: '0% 50%',
      onComplete: () => {
        // 设置初始拖动位置
        position.value = { x: initialX, y: initialY }
        updateDragStyle()
        // 延迟初始化拖动，等待动画完成后
        setTimeout(() => {
          initDraggable()
        }, 100)
      }
    })
  } catch (error) {
    isMinimized.value = false
  }
}

// 恢复到原来的位置
const adDialogPopIn = () => {
  try {
    if (!isMinimized.value) {
      return
    }

    if (!popupContentRef.value || !popupContentRef.value.$el) {
      isMinimized.value = false
      return
    }

    // 获取实际内容元素
    const contentElement = popupContentRef.value.$el

    // 执行放大动画，恢复到原位置
    gsap.to(contentElement, {
      duration: 0.5,
      x: 0,
      y: 0,
      scale: 1,
      ease: 'power2.out',
      force3D: true,
      transformOrigin: '0% 50%',
      onComplete: () => {
        contentElement.style.zIndex = 'auto'
        // 设置缩放状态
        isMinimized.value = false
        // 重置位置
        position.value = { x: 0, y: 0 }
      }
    })
  } catch (error) {
    isMinimized.value = true
  }
}

// 事件处理方法
const handleClose = () => {
  adDialogPopOut()
}

const handleClick = event => {
  // 仅当处于最小化状态时，点击才会触发恢复
  if (isMinimized.value) {
    // 防止事件冒泡，确保子组件的点击事件不会同时触发
    event.stopPropagation()
    event.preventDefault()
    // isMinimized.value = false

    adDialogPopIn()
    return false // 防止默认行为
  }
}

const handleDialogClosed = () => {
  // 如果是缩小状态，不执行下一轮弹窗逻辑
  if (isMinimized.value) {
    return
  }

  if (currentIndex.value < popUps.value.length - 1) {
    saveCurrentIndex(currentIndex.value + 1)
    currentIndex.value++
    popupCanClose.value = false
    show.value = true
  } else {
    adDialogPopOut()
    // markPopupsAsFinished()
  }
}

// 生命周期钩子
onMounted(() => {
  // 更新窗口高度初始值
  windowHeight.value = window.innerHeight
})

onUnmounted(() => {
  // 确保清理任何可能的动画
  if (popupContentRef.value && popupContentRef.value.$el) {
    gsap.killTweensOf(popupContentRef.value.$el)
  }
})
</script>

<style lang="scss" scoped>
.ad-content {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  transform-origin: center center;
  will-change: transform, opacity;
  backface-visibility: hidden;
  perspective: 1000px;
  pointer-events: auto;
  touch-action: none; // 防止触摸设备上的默认行为
}

:deep(.popup-minimized) {
  cursor: move; // 改为move光标
  overflow: hidden;
  transform-origin: center center;
  transform: translateZ(0);
  pointer-events: auto;
  z-index: 2001;
  user-select: none; // 防止拖动时选中文本
}
</style>

<style lang="scss">
.ad-modal {
  position: relative;
  top: 50% !important;
  z-index: 2001;
  display: flex;
  align-items: center;
  width: 100% !important;
  height: 100%;
  margin: 0;
  max-width: calc(100% - 40px) !important;
  background-color: transparent !important;
  pointer-events: auto;
  overflow: visible !important;
  transform: translateZ(0); // 强制使用GPU加速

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

  .van-swipe__indicator {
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
</style>
