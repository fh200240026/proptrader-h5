<template>
  <!-- 广告弹窗 -->
  <van-dialog
    v-model:show="show"
    :show-confirm-button="false"
    :close-on-click-overlay="true"
    class-name="ad-modal"
  >
    <van-swipe
      v-if="popUps.length"
      class="ad-swipe"
      :autoplay="3000"
      :show-indicators="popUps.length > 1"
      @change="handleChange"
    >
      <van-swipe-item v-for="(item, index) in popUps" :key="index" @click="handleGo(item)">
        <img class="ad-img" :src="item.picUrl" />
      </van-swipe-item>
    </van-swipe>
    <div class="close-btn" @click.stop="show = false">
      <van-icon name="cross" size="20" />
    </div>
  </van-dialog>
</template>

<script setup>
import { ref, watch, onMounted, onActivated } from 'vue'
import { useRouter } from 'vue-router'
// import { ROUTES } from '@constants/routes'
import { useAppsFlyerStore } from '@/stores/appsFlyer'
import { getPopUpsApi } from '@/server/api/get-pop-ups'

const { isApp, packageName } = useAppsFlyerStore()
const router = useRouter()

const show = ref(false)
const popUps = ref([])
const currentIndex = ref(0)

// 添加一个标记来追踪是否已经获取过数据
const hasInitialized = ref(false)

// 获取弹窗数据
const fetchPopUps = async () => {
  // 如果已经获取过数据且弹窗正在显示,则不重复获取
  if (hasInitialized.value && show.value) return
  hasInitialized.value = true

  try {
    const response = await getPopUpsApi()
    if (response?.data?.length) {
      popUps.value = response.data
      show.value = true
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
  if (isApp && packageName === 'proptrader.version100') {
    fetchPopUps()
  }
})

// 在组件激活时,如果之前没有成功获取过数据,则重试
onActivated(() => {
  if (isApp && packageName === 'proptrader.version100' && !hasInitialized.value) {
    fetchPopUps()
  }
})

const handleChange = index => {
  currentIndex.value = index
}

const handleGo = item => {
  if (!item) return

  if (item.type === 0) {
    // 内部跳转
    router.push(item.link)
  } else {
    // 外部跳转
    window.open(item.link, '_blank')
  }
}
</script>

<style lang="scss" scoped>
.ad-swipe {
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
  top: 10px;
  right: 10px;
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 24px;
  height: 24px;
  background: rgb(0 0 0 / 60%);
  border-radius: 50%;
  cursor: pointer;

  :deep(.van-icon) {
    color: #fff;
  }

  &:active {
    opacity: 0.8;
  }
}
</style>

<style lang="scss">
.ad-modal {
  background-color: transparent !important;

  .van-dialog__content {
    background-color: transparent;
    position: relative;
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
