<template>
  <div class="secondary-banner-container" v-if="secondaryBanners.length > 0">
    <van-swipe
      class="secondary-banner-swipe"
      :autoplay="3000"
      :show-indicators="true"
      indicator-color="#fff"
      @change="handleSwiperChange"
    >
      <van-swipe-item
        v-for="banner in secondaryBanners"
        :key="banner.id"
        @click="handleBannerClick(banner)"
        v-loading="{
          show: imageLoadingMap[banner.id],
          height: '120px'
        }"
      >
        <img
          class="banner-image"
          :src="banner.picUrl"
          alt="Secondary Banner"
          @load="handleImageLoad(banner.id)"
        />
      </van-swipe-item>
    </van-swipe>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useHomeNewStore } from '@/stores/home-new'
import { storeToRefs } from 'pinia'

defineOptions({
  name: 'SecondaryBanner'
})

const router = useRouter()
const homeNewStore = useHomeNewStore()
const { homeData } = storeToRefs(homeNewStore)

const secondaryBanners = computed(() => {
  return homeData.value.secondaryBanners || []
})

// 图片加载状态管理
const imageLoadingMap = ref({})
const isFirstLoad = ref(true)
const currentBannerIndex = ref(0)

// 初始化所有banner的loading状态，只在第一次加载时设置
watch(
  () => secondaryBanners.value,
  newBanners => {
    if (newBanners && newBanners.length > 0 && isFirstLoad.value) {
      // 添加所有banner的loading状态
      newBanners.forEach(banner => {
        imageLoadingMap.value[banner.id] = true
      })
    }
  },
  { immediate: true }
)

// 处理图片加载完成
const handleImageLoad = bannerId => {
  if (isFirstLoad.value) {
    imageLoadingMap.value[bannerId] = false
    // 检查是否所有图片都加载完成
    const allLoaded = Object.values(imageLoadingMap.value).every(loading => !loading)
    if (allLoaded) {
      isFirstLoad.value = false
    }
  }
}

// 处理轮播切换事件
const handleSwiperChange = index => {
  currentBannerIndex.value = index
}

// 处理banner点击
const handleBannerClick = banner => {
  if (!banner.url) return

  if (banner.jumpType === 1) {
    // 外部链接，打开新窗口
    window.open(banner.url, '_blank')
  } else {
    // 内部路由跳转
    router.push({
      path: banner.url,
      query: { bannerId: banner.id }
    })
  }
}
</script>

<style lang="scss" scoped>
.secondary-banner-container {
  width: 100%;
  margin: 24px 0 -8px;

  .secondary-banner-swipe {
    width: 375px;
    height: 120px;
    overflow: hidden;

    .banner-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    :deep(.van-swipe__indicators) {
      bottom: 8px;

      .van-swipe__indicator {
        width: 5px;
        height: 5px;
        margin: 0 2px;
        background: rgb(255 255 255 / 40%);
        opacity: 1;

        &--active {
          background: #fff;
        }
      }
    }
  }
}
</style>
