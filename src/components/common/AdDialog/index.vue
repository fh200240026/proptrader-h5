<template>
  <!-- 广告弹窗 -->
  <van-dialog
    v-model:show="show"
    :show-confirm-button="false"
    :close-on-click-overlay="imageLoaded"
    class-name="ad-modal"
    @closed="handleDialogClosed"
  >
    <div v-if="currentPopUp" class="ad-content" :key="currentIndex">
      <template v-if="currentIndex === 0">
        <ad-dialog-type-1 ref="adDialogType1Ref" />
      </template>
      <template v-else>
        <img
          class="ad-img"
          :src="currentPopUp.picUrl"
          @load="handleImageLoad"
          v-loading="!imageLoaded"
          @click="handleGo(currentPopUp)"
        />
      </template>
    </div>
    <div class="close-btn" v-show="imageLoaded" @click.stop="handleClose">
      <van-icon name="cross" size="14" />
    </div>
  </van-dialog>
</template>

<script setup>
import { ref, watch, onMounted, onActivated, computed } from 'vue'
import { useRouter } from 'vue-router'
// import { ROUTES } from '@constants/routes'
import { useAppsFlyerStore } from '@/stores/appsFlyer'
import { getPopUpsApi } from '@/server/api/get-pop-ups'
import AdDialogType1 from './AdDialogType_1.vue'

const { isApp, packageName } = useAppsFlyerStore()
const router = useRouter()
const adDialogType1Ref = ref(null)

const show = ref(false)
const popUps = ref([])
const currentIndex = ref(0)
const imageLoaded = ref(false)

// 改为计算属性
const currentPopUp = computed(() => {
  return popUps.value[currentIndex.value]
})

// 添加一个标记来追踪是否已经获取过数据
const hasInitialized = ref(false)

// 获取弹窗数据
const fetchPopUps = async () => {
  if (hasInitialized.value && show.value) return

  try {
    const response = await getPopUpsApi()
    if (response?.data?.length) {
      popUps.value = [
        { type: 'promotion' }, // 第一个弹窗使用 AdDialogType1 组件
        ...response.data
      ]
      console.log('popUps: ', popUps)
      currentIndex.value = 0
      show.value = true
      hasInitialized.value = true

      // 如果是第一个弹窗,显示 AdDialogType1
      if (adDialogType1Ref.value) {
        adDialogType1Ref.value.show = true
      }
    }
  } catch (error) {
    console.error('Failed to fetch pop-ups:', error)
  }
}

// watch(
//   isApp,
//   () => {
//     uni打包的app才弹窗
//     if (isApp && packageName === 'proptrader.version100') {
//       fetchPopUps()
//     }
//   },
//   {
//     immediate: true
//   }
// )

// 在组件挂载时获取弹窗数据
onMounted(() => {
  fetchPopUps()
})

// 在组件激活时,如果之前没有成功获取过数据,则重试
onActivated(() => {
  fetchPopUps()
})

// 处理弹窗关闭
const handleClose = () => {
  if (currentIndex.value === 0 && adDialogType1Ref.value) {
    adDialogType1Ref.value.show = false
  }
  show.value = false
}

// 图片加载完成的处理函数
const handleImageLoad = () => {
  imageLoaded.value = true
}

// 弹窗完全关闭后的回调
const handleDialogClosed = () => {
  if (currentIndex.value < popUps.value.length - 1) {
    currentIndex.value++
    imageLoaded.value = false
    show.value = true

    // 如果切换到第一个弹窗,显示 AdDialogType1
    if (currentIndex.value === 0 && adDialogType1Ref.value) {
      adDialogType1Ref.value.show = true
    }
  }
}

// 处理点击跳转
const handleGo = item => {
  if (!item) return

  if (item.type === 0) {
    // 内部跳转
    router.push(item.link)
  } else if (item.type === 1) {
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

.ad-img {
  display: block;
  width: 100%;
  height: auto;
}

.close-btn {
  position: absolute;
  top: -50px;
  right: 0;
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 24px;
  height: 24px;
  background: transparent;
  border-radius: 50%;
  border: 1px solid #fff;
  cursor: pointer;

  :deep(.van-icon) {
    color: #fff;
    padding-left: 1px;
  }

  &:active {
    opacity: 0.8;
  }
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
