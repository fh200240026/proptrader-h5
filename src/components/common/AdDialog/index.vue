<template>
  <!-- 广告弹窗 -->
  <van-dialog
    v-model:show="show"
    :show-confirm-button="false"
    :close-on-click-overlay="canCloseOnOverlay"
    class-name="ad-modal"
    @closed="handleDialogClosed"
  >
    <div v-if="currentPopUp" class="ad-content" :key="currentIndex">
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
import { ref, computed, onMounted, onActivated, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useHomeNewStore } from '@/stores/home-new'
import { useAppsFlyerStore } from '@/stores/appsFlyer'
import { POPUP_NAMES, POPUP_LINK_TYPES, AD_DIALOG_STORAGE_KEYS } from '@/constants/enums'
import AdDialogContentType0 from './AdDialogContentType_0.vue'
import AdDialogContentType1 from './AdDialogContentType_1.vue'
import AdDialogContentType2 from './AdDialogContentType_2.vue'
import AdDialogContentType3 from './AdDialogContentType_3.vue'
import AdDialogContentType4 from './AdDialogContentType_4.vue'
import AdDialogContentTypeFirst1000 from './AdDialogContentType_First1000.vue'
import { ROUTES } from '@/constants/routes'
const { isApp, packageName } = useAppsFlyerStore()
const homeNewStore = useHomeNewStore()
const router = useRouter()

// 弹窗类型与组件的映射
const POPUP_COMPONENTS = {
  [POPUP_NAMES.FREE_1000]: AdDialogContentType0,
  [POPUP_NAMES.FIRST_2000]: AdDialogContentType1,
  [POPUP_NAMES.FREE_TRAIL]: AdDialogContentType2,
  [POPUP_NAMES.BUY_ONE_GET_ONE]: AdDialogContentType3,
  [POPUP_NAMES.FIRST_1000]: AdDialogContentTypeFirst1000
}

// 弹窗类型映射配置
const POPUP_TYPE_MAP = {
  // [POPUP_NAMES.FREE_1000]: {
  //   name: POPUP_NAMES.FREE_1000,
  //   linkType: 0,
  //   link: ROUTES.ADD_CHALLENGE
  // },
  // [POPUP_NAMES.FIRST_2000]: {
  //   name: POPUP_NAMES.FIRST_2000,
  //   linkType: 0,
  //   link: ROUTES.ADD_CHALLENGE
  // },
  // [POPUP_NAMES.FREE_TRAIL]: {
  //   name: POPUP_NAMES.FREE_TRAIL,
  //   linkType: 0,
  //   link: ROUTES.FREE_TRIAL
  // },
  // [POPUP_NAMES.BUY_ONE_GET_ONE]: {
  //   name: POPUP_NAMES.BUY_ONE_GET_ONE,
  //   linkType: 0,
  //   link: ROUTES.ADD_CHALLENGE,
  //   query: {
  //     type: POPUP_NAMES.BUY_ONE_GET_ONE
  //   }
  // },
  [POPUP_NAMES.FIRST_1000]: {
    name: POPUP_NAMES.FIRST_1000,
    linkType: 0,
    link: ROUTES.ADD_CHALLENGE,
    query: {
      type: POPUP_NAMES.FIRST_1000,
      balance: 1000
    }
  }
}

const show = ref(false)
const popUps = ref([])
const currentIndex = ref(0)
const popupCanClose = ref(false)

// 获取上次查看的索引
const getLastViewedIndex = () => {
  const lastIndex = sessionStorage.getItem(AD_DIALOG_STORAGE_KEYS.LAST_INDEX)
  return lastIndex ? parseInt(lastIndex) : 0
}

// 保存当前查看的索引
const saveCurrentIndex = index => {
  console.log('index:saveCurrentIndex ', index)
  sessionStorage.setItem(AD_DIALOG_STORAGE_KEYS.LAST_INDEX, index)
}

// 标记弹窗浏览完成
const markPopupsAsFinished = () => {
  sessionStorage.setItem(AD_DIALOG_STORAGE_KEYS.FINISH_FLAG, 'true')
}

// 当前弹窗数据
const currentPopUp = computed(() => {
  console.log('currentIndex.value: ', currentIndex.value)
  if (currentIndex.value === undefined) return false
  return popUps.value[currentIndex.value]
})

// 是否允许点击遮罩层关闭
const canCloseOnOverlay = computed(() => {
  return popupCanClose.value
})

// 根据弹窗name获取对应的组件
const getPopupComponent = name => {
  console.log('name: ', name)
  return POPUP_COMPONENTS[name] || null
}

// 获取弹窗数据
const fetchPopUps = async () => {
  // 如果弹窗正在显示，不重复获取
  if (show.value) return

  try {
    // 使用 homeNewStore 中的 popUps 数据
    const popUpsList = homeNewStore.homeData.popUps
    if (popUpsList?.length) {
      // 只保留 FIRST_1000 类型的弹窗
      const filteredPopUps = popUpsList.filter(type => type === POPUP_NAMES.FIRST_1000)

      // 根据接口返回的popUps列表映射弹窗数据
      popUps.value = filteredPopUps.map(type => POPUP_TYPE_MAP[type] || null).filter(Boolean)

      // 如果没有符合条件的弹窗，直接返回
      if (!popUps.value.length) {
        return
      }

      // 检查是否已经完成浏览
      if (sessionStorage.getItem(AD_DIALOG_STORAGE_KEYS.FINISH_FLAG) === 'true') {
        return
      }

      // 从上次查看的位置继续
      currentIndex.value = getLastViewedIndex()

      // 如果当前索引已经超出范围，重置为0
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
    console.log('newPopUps:@@@@@@ ', newPopUps)
    const canShow = !isApp || (isApp && packageName === 'proptrader.version100')
    if (newPopUps?.length && canShow) {
      fetchPopUps()
    }
  },
  { immediate: true }
)

// 处理弹窗关闭
const handleClose = () => {
  show.value = false
}

// 弹窗完全关闭后的回调
const handleDialogClosed = () => {
  if (currentIndex.value < popUps.value.length - 1) {
    // 保存当前索引+1，表示下次从下一个开始
    saveCurrentIndex(currentIndex.value + 1)
    // 更新当前索引并显示下一个弹窗
    currentIndex.value++
    popupCanClose.value = false
    show.value = true
  } else {
    // 标记已完成浏览
    markPopupsAsFinished()
  }
}

// 处理点击跳转
const handleGo = item => {
  if (!item) return

  if (item.type === POPUP_LINK_TYPES.INTERNAL) {
    // 内部跳转
    router.push(item.link)
  } else if (item.type === POPUP_LINK_TYPES.EXTERNAL) {
    // 外部跳转
    window.open(item.link, '_blank')
  }
  handleClose()
}
</script>

<style lang="scss" scoped>
.ad-content {
  width: 100%;
  height: 100%;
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

  .van-dialog__content {
    position: relative;
    width: 100%;
    background-color: transparent;
    pointer-events: auto;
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
