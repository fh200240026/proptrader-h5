<template>
  <div id="home_banner" class="promotion-banner-container">
    <!-- Loading状态 -->
    <div v-if="loading" class="loading-container">
      <div class="loading-card">
        <div class="loading-skeleton"></div>
      </div>
    </div>

    <!-- 轮播内容 -->
    <swiper
      v-else-if="banners.length > 0"
      :modules="[Autoplay, Pagination]"
      :slides-per-view="1"
      :space-between="16"
      :autoplay="{
        delay: 3000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
      }"
      :pagination="{
        clickable: true,
        el: `.${props.paginationClass}`
      }"
      :loop="true"
      class="promotion-swiper"
    >
      <!-- 展示banner数据 -->
      <swiper-slide v-for="banner in banners" :key="banner.id">
        <div class="promotion-card">
          <component
            :is="resolvePromotionComponent(banner.id)"
            :banner-data="banner"
            @handleBannerClick="handleBannerClick"
          />
        </div>
      </swiper-slide>
    </swiper>

    <!-- 轮播指示器 -->
    <div
      v-if="!loading && banners.length > 0"
      :class="['swiper-pagination', props.paginationClass]"
    ></div>
  </div>
</template>

<script setup>
import { computed, defineAsyncComponent } from 'vue'
import { useRouter } from 'vue-router'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, Pagination } from 'swiper/modules'
import { useHomeNewStore } from '@/stores/home-new'
import { useAuthStore } from '@/stores/auth-dialog'
import { storeToRefs } from 'pinia'
import { trackType3 } from '@/server/api/save-event-tracking-log'

// 导入Swiper样式
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/autoplay'

const props = defineProps({
  paginationClass: {
    type: String,
    default: 'swiper-pagination'
  }
})

const router = useRouter()
const homeNewStore = useHomeNewStore()
const { homeData, loading } = storeToRefs(homeNewStore)
const { checkIsLogin } = useAuthStore()

// 动态导入推广轮播组件
const PromotionDefault = defineAsyncComponent(
  () => import('./promotion-banner/PromotionStarForm.vue')
)
const PromotionEducation = defineAsyncComponent(
  () => import('./promotion-banner/PromotionService.vue')
)
const PromotionFree1000 = defineAsyncComponent(
  () => import('./promotion-banner/PromotionFree1000.vue')
)
const PromotionStarForm = defineAsyncComponent(
  () => import('./promotion-banner/PromotionStarForm.vue')
)

const PromotionService = defineAsyncComponent(
  () => import('./promotion-banner/PromotionService.vue')
)

const PromotionExtraOff50 = defineAsyncComponent(
  () => import('./promotion-banner/PromotionExtraOff50.vue')
)

const PromotionBuyOneGetOne = defineAsyncComponent(
  () => import('./promotion-banner/PromotionBuyOneGetOne.vue')
)

// bannerId到组件的映射表
const promotionIdToComponentMap = {
  '1928326217374760961': PromotionFree1000,
  '1934116029532934146': PromotionStarForm,
  '1923254591629246465': PromotionService,
  '1953005470909411329': PromotionExtraOff50,
  '1963163644926980098': PromotionBuyOneGetOne
}

// 解析推广组件
const resolvePromotionComponent = bannerId => {
  const component = promotionIdToComponentMap[bannerId]
  if (!component) {
    console.warn(
      `PromotionBanner.vue: No component mapped for banner ID: ${bannerId}. Using default component.`
    )
    return PromotionDefault // 如果没有找到映射，使用默认组件
  }
  return component
}

// 获取banner数据
const banners = computed(() => {
  return homeData.value.banners || []
})

// 处理banner点击，参照Banner.vue的实现
const handleBannerClick = banner => {
  // 添加轮播图点击埋点
  trackType3._trackBannerCarousel(banner.id)

  const whiteList = ['1923254591629246465']
  if (!whiteList.includes(banner.id)) {
    const isLogin = checkIsLogin()
    if (!isLogin) return
  }
  if (banner.jumpType === 0) {
    // 内部跳转
    router.push({
      path: banner.url,
      query: { bannerId: banner.id }
    })
  } else if (banner.jumpType === 1) {
    // 外部跳转
    window.open(banner.url, '_blank')
  }
}

defineOptions({
  name: 'PromotionBanner'
})
</script>

<style lang="scss" scoped>
.promotion-banner-container {
  position: relative;
  width: 100%;
  padding: 0 14px;
  margin-bottom: 16px;
  font-family: Poppins;

  *:not(.van-icon, .van-icon *) {
    font-family: Poppins;
  }
}

.promotion-swiper {
  position: relative;
  width: 100%;
  height: auto;
}

.promotion-card {
  position: relative;
  width: 100%;
  aspect-ratio: 347 / 132;
  overflow: hidden;
  border-radius: 10px;

  // border: 1px solid red;

  border: 0.426px solid rgb(76 84 100 / 50%);

  // background: linear-gradient(107deg, #00050e 1.85%, #130673 100%);
}

// Loading样式
.loading-container {
  width: 100%;
}

.loading-card {
  position: relative;
  width: 100%;
  aspect-ratio: 347 / 132;
  overflow: hidden;
  border-radius: 10px;
  background: linear-gradient(90deg, #1a2332 0%, #0f1a27 100%);
}

.loading-skeleton {
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, #2a3a4a 25%, #3a4a5a 50%, #2a3a4a 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

@keyframes loading {
  0% {
    background-position: 200% 0;
  }

  100% {
    background-position: -200% 0;
  }
}

// 自定义分页器样式
:deep(.swiper-pagination) {
  position: absolute;
  bottom: 5px;
  left: 50%;
  z-index: 10;
  display: flex;
  justify-content: center;
  gap: 0;
  transform: translateX(-50%);

  .swiper-pagination-bullet {
    width: 6px;
    height: 6px;
    background: $primary-light-blue;
    opacity: 1;
    border-radius: 50%;
    transition: all 0.3s ease;

    &.swiper-pagination-bullet-active {
      width: 14px;
      height: 6px;
      border-radius: 4px;
      background: $primary-color;
    }
  }
}
</style>
