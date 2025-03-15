<template>
  <van-dialog
    v-model:show="show"
    :show-confirm-button="false"
    :close-on-click-overlay="canCloseOnOverlay"
    :overlay="!isMinimized"
    class-name="ad-modal"
    ref="adDialogRef"
    :class="{ 'minimized-dialog': isMinimized }"
    @closed="handleDialogClosed"
  >
    <div
      v-if="currentPopUp"
      class="ad-content"
      :class="{ 'ad-content-minimized': isMinimized }"
      :key="currentIndex"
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
</template>

<script setup>
import { ref, computed, watch, onUnmounted, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { useHomeNewStore } from '@/stores/home-new'
import { useAppsFlyerStore } from '@/stores/appsFlyer'
import { POPUP_NAMES, AD_DIALOG_STORAGE_KEYS } from '@/constants/enums'
import { ROUTES } from '@/constants/routes'
import gsap from 'gsap'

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
const adDialogRef = ref(null)
const isMinimized = ref(false)
const windowHeight = ref(window.innerHeight)
const scaleFactor = ref(0.2)
// 添加动画状态标志
const isAnimating = ref(false)

// 拖动相关状态 - 简化为单一坐标
const position = ref({ x: 0, y: 0 })
// 记录最后一次缩小时的位置，用于下次缩小时的目标位置
const lastMinimizedPosition = ref({ x: 0, y: 0 })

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

      const isFinished = sessionStorage.getItem(AD_DIALOG_STORAGE_KEYS.FINISH_FLAG) === 'true'
      currentIndex.value = getLastViewedIndex()

      if (currentIndex.value >= popUps.value.length) {
        markPopupsAsFinished()
        sessionStorage.removeItem(AD_DIALOG_STORAGE_KEYS.LAST_INDEX)
        currentIndex.value = 0
      }

      show.value = true

      // 如果已经查看过全部弹窗，直接以缩小状态显示
      if (isFinished) {
        // 使用 nextTick 确保弹窗元素已经渲染完成
        nextTick(() => {
          adDialogPopOut()
        })
      }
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
  // 更新最后缩小位置，以便下次缩小时使用
  lastMinimizedPosition.value = { ...pos }
}

// 弹窗缩放相关方法
const adDialogPopOut = () => {
  try {
    // 确保内容组件存在
    if (!popupContentRef.value || !popupContentRef.value.$el) {
      return
    }

    // 设置动画状态为进行中
    isAnimating.value = true

    // 设置缩放状态
    isMinimized.value = true

    // 更新当前窗口高度
    windowHeight.value = window.innerHeight

    // 获取实际内容元素
    const contentElement = popupContentRef.value.$el
    console.log('contentElement:#### ', contentElement)

    // 终止任何正在进行的动画
    gsap.killTweensOf(contentElement)

    // 获取元素当前的变换信息
    const currentTransform = contentElement.style.transform
    let currentX = 0
    let currentY = 0
    let currentScale = 1 // 默认为1

    // 尝试从当前transform中提取位置和缩放值
    if (currentTransform) {
      const translateMatch = currentTransform.match(/translate\(([^,]+),\s*([^)]+)\)/)
      if (translateMatch && translateMatch.length >= 3) {
        currentX = parseFloat(translateMatch[1])
        currentY = parseFloat(translateMatch[2])
        console.log('成功从transform提取位置:', { x: currentX, y: currentY })
      } else {
        console.warn('从transform提取位置失败，使用默认位置')
      }

      const scaleMatch = currentTransform.match(/scale\(([^)]+)\)/)
      if (scaleMatch && scaleMatch.length >= 2) {
        currentScale = parseFloat(scaleMatch[1])
        console.log('成功从transform提取缩放值:', currentScale)
      } else {
        console.warn('从transform提取缩放值失败，使用默认缩放值:1')
      }
    } else {
      console.warn('元素没有transform样式，使用默认位置和缩放')
    }

    // 获取元素原始尺寸
    const rect = contentElement.getBoundingClientRect()
    const elementWidth = rect.width / currentScale // 考虑当前缩放
    const elementHeight = rect.height / currentScale

    // 计算缩放后的尺寸
    const scaledWidth = elementWidth * scaleFactor.value
    const scaledHeight = elementHeight * scaleFactor.value

    // 确定目标位置 - 使用上次拖拽位置或默认位置
    let targetX, targetY

    // 如果有上次拖拽的位置且不是初始值，使用它
    if (lastMinimizedPosition.value.x !== 0 || lastMinimizedPosition.value.y !== 0) {
      console.log('使用上次拖拽位置缩放:', lastMinimizedPosition.value)
      targetX = lastMinimizedPosition.value.x
      targetY = lastMinimizedPosition.value.y
    } else {
      // 首次缩放时使用默认位置
      targetX = 0
      // 默认位置，垂直居中且略微向下偏移
      targetY = -scaledHeight / 2 + 300
      console.log('使用默认位置缩放:', { x: targetX, y: targetY })
    }

    console.log('弹窗缩放位置计算:', {
      windowSize: { width: window.innerWidth, height: window.innerHeight },
      elementSize: { width: elementWidth, height: elementHeight },
      scaledSize: { width: scaledWidth, height: scaledHeight },
      targetPosition: { x: targetX, y: targetY },
      lastPosition: lastMinimizedPosition.value,
      currentPosition: { x: currentX, y: currentY, scale: currentScale }
    })

    // 使用GSAP timeline来控制动画顺序
    const tl = gsap.timeline()

    // 确保动画开始前元素处于正确的初始位置
    tl.set(contentElement, {
      x: currentX,
      y: currentY,
      scale: currentScale,
      transformOrigin: '0% 50%',
      force3D: true,
      overwrite: true // 确保覆盖任何现有的transform
    })

    // 添加一个小延迟确保初始状态被正确应用
    tl.to(contentElement, {
      duration: 0.01,
      x: currentX,
      y: currentY,
      scale: currentScale,
      onStart: () => {
        console.log('初始化动画位置:', { x: currentX, y: currentY, scale: currentScale })
      }
    })

    // 执行缩放动画到目标位置
    tl.to(contentElement, {
      duration: 0.5,
      x: targetX,
      y: targetY,
      scale: scaleFactor.value,
      zIndex: 2001,
      ease: 'power2.out',
      force3D: true,
      onComplete: () => {
        // 设置拖动位置
        position.value = { x: targetX, y: targetY }
        // 动画完成，重置动画状态
        isAnimating.value = false
        console.log('缩小动画完成，最终位置:', { x: targetX, y: targetY, scale: scaleFactor.value })
      }
    })
  } catch (error) {
    console.error('最小化弹窗失败:', error, error.stack)
    isMinimized.value = false
    isAnimating.value = false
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

    // 设置动画状态为进行中
    isAnimating.value = true

    // 获取实际内容元素
    const contentElement = popupContentRef.value.$el

    // 终止任何正在进行的动画
    gsap.killTweensOf(contentElement)

    // 获取元素当前的变换信息
    const currentTransform = contentElement.style.transform
    console.log('当前元素transform:', currentTransform)

    // 从transform字符串中提取实际位置值
    let currentX = 0
    let currentY = 0
    let currentScale = scaleFactor.value

    // 使用正则表达式从transform字符串中提取x、y和scale值
    if (currentTransform) {
      const translateMatch = currentTransform.match(/translate\(([^,]+),\s*([^)]+)\)/)
      if (translateMatch && translateMatch.length >= 3) {
        currentX = parseFloat(translateMatch[1])
        currentY = parseFloat(translateMatch[2])
        console.log('成功从transform提取位置:', { x: currentX, y: currentY })
      } else {
        console.warn('从transform提取位置失败，使用备用位置')
        // 备用：使用保存的position值或lastMinimizedPosition
        if (position.value.x !== 0 || position.value.y !== 0) {
          currentX = position.value.x
          currentY = position.value.y
          console.log('使用保存的position作为备用:', position.value)
        } else if (lastMinimizedPosition.value.x !== 0 || lastMinimizedPosition.value.y !== 0) {
          currentX = lastMinimizedPosition.value.x
          currentY = lastMinimizedPosition.value.y
          console.log('使用lastMinimizedPosition作为备用:', lastMinimizedPosition.value)
        }
      }

      const scaleMatch = currentTransform.match(/scale\(([^)]+)\)/)
      if (scaleMatch && scaleMatch.length >= 2) {
        currentScale = parseFloat(scaleMatch[1])
        console.log('成功从transform提取缩放值:', currentScale)
      } else {
        console.warn('从transform提取缩放值失败，使用默认缩放值:', scaleFactor.value)
      }
    } else {
      console.warn('元素没有transform样式，使用备用位置')
      // 如果没有transform，使用保存的position值
      if (position.value.x !== 0 || position.value.y !== 0) {
        currentX = position.value.x
        currentY = position.value.y
      } else if (lastMinimizedPosition.value.x !== 0 || lastMinimizedPosition.value.y !== 0) {
        currentX = lastMinimizedPosition.value.x
        currentY = lastMinimizedPosition.value.y
      }
    }

    console.log('从transform提取的实际位置和缩放:', {
      x: currentX,
      y: currentY,
      scale: currentScale
    })
    console.log('保存的position值:', position.value)
    console.log('保存的lastMinimizedPosition值:', lastMinimizedPosition.value)

    // 使用GSAP的timeline来控制动画顺序
    const tl = gsap.timeline()

    // 确保动画开始前元素处于正确的初始位置
    tl.set(contentElement, {
      x: currentX,
      y: currentY,
      scale: currentScale,
      transformOrigin: '0% 50%',
      force3D: true,
      overwrite: true // 确保覆盖任何现有的transform
    })

    // 添加一个小延迟确保初始状态被正确应用
    tl.to(contentElement, {
      duration: 0.01,
      x: currentX,
      y: currentY,
      scale: currentScale,
      onStart: () => {
        console.log('初始化动画位置:', { x: currentX, y: currentY, scale: currentScale })
      }
    })

    // 然后动画到目标位置
    tl.to(contentElement, {
      duration: 0.5,
      x: 0,
      y: 0,
      scale: 1,
      ease: 'power2.out',
      force3D: true,
      onComplete: () => {
        contentElement.style.zIndex = 'auto'
        isMinimized.value = false
        position.value = { x: 0, y: 0 }
        // 动画完成，重置动画状态
        isAnimating.value = false
      }
    })
  } catch (error) {
    console.error('恢复弹窗失败:', error, error.stack)
    isMinimized.value = true
    isAnimating.value = false
  }
}

// 事件处理方法
const handleClose = () => {
  adDialogPopOut()
  markPopupsAsFinished()
}

const handleClick = () => {
  // 仅当处于最小化状态时，且不在动画过程中，点击才会触发恢复
  if (isMinimized.value && !isAnimating.value) {
    adDialogPopIn()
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
    markPopupsAsFinished()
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
}

.ad-content-minimized {
  display: flex;
  width: 100%;
  height: 100%;
  transform-origin: center center;
  will-change: transform, opacity;
  backface-visibility: hidden;

  // // perspective: 1000px;
  pointer-events: auto;
  touch-action: none; // 防止触摸设备上的默认行为
}

:deep(.popup-minimized) {
  z-index: 2001;
  cursor: move; // 改为move光标
  overflow: hidden;
  transform-origin: center center;
  transform: translateZ(0);
  pointer-events: auto;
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

  // max-width: calc(100% - 40px) !important;
  max-width: 100% !important;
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
