<template>
  <div class="promotion-banner-container">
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
        el: '.swiper-pagination'
      }"
      :loop="true"
      class="promotion-swiper"
    >
      <!-- 展示banner数据 -->
      <swiper-slide v-for="banner in banners" :key="banner.id">
        <div class="promotion-card" @click="handleBannerClick(banner)">
          <div class="promotion-content">
            <img :src="banner.picUrl" alt="banner" class="banner-img" />
            <button class="lets-go-button" @click.stop="handleBannerClick(banner)">
              Let's Go!
            </button>
          </div>
        </div>
      </swiper-slide>
    </swiper>

    <!-- 轮播指示器 -->
    <div v-if="!loading && banners.length > 0" class="swiper-pagination"></div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, Pagination } from 'swiper/modules'
import { useHomeNewStore } from '@/stores/home-new'
import { useAuthStore } from '@/stores/auth-dialog'
import { storeToRefs } from 'pinia'

// 导入Swiper样式
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/autoplay'

const router = useRouter()
const homeNewStore = useHomeNewStore()
const { homeData, loading } = storeToRefs(homeNewStore)
const { checkIsLogin } = useAuthStore()

// 获取banner数据
const banners = computed(() => {
  return homeData.value.banners || []
})

// 处理banner点击，参照Banner.vue的实现
const handleBannerClick = banner => {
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
  margin-bottom: 20px;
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
  cursor: pointer;
  border-radius: 10px;
}

.promotion-content {
  position: relative;
  width: 100%;
  height: 100%;
}

.banner-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 10px;
}

.lets-go-button {
  position: absolute;
  bottom: 15px;
  left: 25px;
  z-index: 5;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 80px;
  height: 20px;
  color: #3b76ec;
  font-family: Poppins;
  font-size: 10px;
  font-weight: bold;
  font-weight: 400;
  text-align: center;
  background-color: #fff;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;

  &:hover {
    transform: scale(0.95);
    opacity: 0.9;
  }

  &:active {
    opacity: 0.9;
    transform: scale(0.95);
  }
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
