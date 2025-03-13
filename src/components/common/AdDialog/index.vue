<template>
  <van-dialog
    v-model:show="show"
    :show-confirm-button="false"
    :close-on-click-overlay="canCloseOnOverlay"
    class-name="ad-modal"
    @closed="handleDialogClosed"
  >
    <div v-if="currentPopUp" class="ad-content" :key="currentIndex" ref="adContentRef">
      <component
        :is="getPopupComponent(currentPopUp.name)"
        :popup-data="currentPopUp"
        v-model:canClose="popupCanClose"
        @close="handleClose"
      />
    </div>
  </van-dialog>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useHomeNewStore } from '@/stores/home-new'
import { useAppsFlyerStore } from '@/stores/appsFlyer'
import { POPUP_NAMES, POPUP_LINK_TYPES, AD_DIALOG_STORAGE_KEYS } from '@/constants/enums'
import AdDialogContentType0 from './AdDialogContentType_0.vue'
import AdDialogContentType1 from './AdDialogContentType_1.vue'
import AdDialogContentType2 from './AdDialogContentType_2.vue'
import AdDialogContentType3 from './AdDialogContentType_3.vue'
import AdDialogContentTypeFirst1000 from './AdDialogContentType_First1000.vue'

import AdDialogContentTypePromotionsOff from './AdDialogContentType_PromotionsOff.vue'

import AdDialogContentTypeCombinedCoupon from './AdDialogContentType_CombinedCoupon.vue'
import { ROUTES } from '@/constants/routes'
import gsap from 'gsap'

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

const show = ref(false)
const popUps = ref([])
const currentIndex = ref(0)
const popupCanClose = ref(false)
const adContentRef = ref(null)

// 获取上次查看的索引
const getLastViewedIndex = () => {
  const lastIndex = sessionStorage.getItem(AD_DIALOG_STORAGE_KEYS.LAST_INDEX)
  return lastIndex ? parseInt(lastIndex) : 0
}

// 保存当前查看的索引
const saveCurrentIndex = index => {
  sessionStorage.setItem(AD_DIALOG_STORAGE_KEYS.LAST_INDEX, index)
}

// 标记弹窗浏览完成
const markPopupsAsFinished = () => {
  sessionStorage.setItem(AD_DIALOG_STORAGE_KEYS.FINISH_FLAG, 'true')
}

// 当前弹窗数据
const currentPopUp = computed(() => {
  if (currentIndex.value === undefined) return false
  return popUps.value[currentIndex.value]
})

// 是否允许点击遮罩层关闭
const canCloseOnOverlay = computed(() => {
  return popupCanClose.value
})

// 根据弹窗name获取对应的组件
const getPopupComponent = name => {
  return POPUP_COMPONENTS[name] || null
}

// 获取弹窗数据
const fetchPopUps = async () => {
  if (show.value) return

  try {
    const popUpsList = homeNewStore.homeData.popUps
    console.log('popUpsList:######### ', popUpsList)
    if (popUpsList?.length) {
      popUps.value = popUpsList.map(type => POPUP_TYPE_MAP[type] || null).filter(Boolean)
      console.log('popUps.value:@@@@ ', popUps.value)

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

// 处理弹窗关闭
const handleClose = () => {
  // 获取目标元素位置（红框区域）
  const targetElement = document.querySelector('[data-target="promotion-box"]')

  if (adContentRef.value && targetElement) {
    // 获取弹窗和目标元素的位置信息
    const dialogRect = adContentRef.value.getBoundingClientRect()
    const targetRect = targetElement.getBoundingClientRect()

    console.log('Dialog rect:', dialogRect)
    console.log('Target rect:', targetRect)

    // 计算缩放比例和位移
    const scaleX = targetRect.width / dialogRect.width
    const scaleY = targetRect.height / dialogRect.height
    const scale = Math.min(scaleX, scaleY) * 0.9 // 稍微缩小一点，确保完全适应目标区域

    // 计算中心点位移
    const dialogCenterX = dialogRect.left + dialogRect.width / 2
    const dialogCenterY = dialogRect.top + dialogRect.height / 2
    const targetCenterX = targetRect.left + targetRect.width / 2
    const targetCenterY = targetRect.top + targetRect.height / 2

    // 使用GSAP创建动画
    gsap.to(adContentRef.value, {
      duration: 0.6,
      scale: scale,
      x: targetCenterX - dialogCenterX,
      y: targetCenterY - dialogCenterY,
      opacity: 0,
      ease: 'power2.out',
      onComplete: () => {
        // 动画完成后关闭弹窗
        show.value = false
        // 重置变换
        gsap.set(adContentRef.value, { clearProps: 'all' })
      }
    })
  } else {
    console.warn('Target element or dialog content not found')
    // 如果找不到目标元素，直接关闭弹窗
    show.value = false
  }
}

// 弹窗完全关闭后的回调
const handleDialogClosed = () => {
  if (currentIndex.value < popUps.value.length - 1) {
    saveCurrentIndex(currentIndex.value + 1)
    currentIndex.value++
    popupCanClose.value = false
    show.value = true
  } else {
    markPopupsAsFinished()
  }
}
</script>

<style lang="scss" scoped>
.ad-content {
  width: 100%;
  height: 100%;
  transform-origin: center center;
  will-change: transform, opacity;
  backface-visibility: hidden;
  perspective: 1000px;
}
</style>

<style lang="scss">
.ad-modal {
  top: 50% !important;
  z-index: 2001;
  display: flex;
  align-items: center;
  width: 100% !important;
  height: 100%;
  margin: 0;
  max-width: calc(100% - 40px) !important;
  background-color: transparent !important;
  pointer-events: none;
  overflow: visible !important;

  .van-dialog__content {
    position: relative;
    width: 100%;
    background-color: transparent;
    pointer-events: auto;
    overflow: visible !important;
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
