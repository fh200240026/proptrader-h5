<template>
  <div id="secondary_banner" class="secondary-banner-container">
    <!-- Loading状态 -->
    <div v-if="loading" class="loading-container">
      <div class="loading-card">
        <div class="loading-skeleton"></div>
      </div>
    </div>

    <!-- 次级Banner内容 -->
    <div v-else-if="shouldShowSecondaryBanner" class="secondary-banner-card">
      <component
        :is="resolveSecondaryBannerComponent(targetBannerId)"
        :banner-data="bannerData"
        @handleBannerClick="handleSecondaryBannerClick"
      />
    </div>
  </div>
</template>

<script setup>
import { computed, defineAsyncComponent } from 'vue'
import { useRouter } from 'vue-router'
import { useHomeNewStore } from '@/stores/home-new'
import { useAuthStore } from '@/stores/auth-dialog'
import { storeToRefs } from 'pinia'

const router = useRouter()
const homeNewStore = useHomeNewStore()
const { homeData, loading } = storeToRefs(homeNewStore)
const { checkIsLogin } = useAuthStore()

// 动态导入次级banner组件
const PromotionBuyOneGetOne = defineAsyncComponent(
  () => import('./secondary-banner/PromotionBuyOneGetOne.vue')
)

// 次级banner ID到组件的映射表
const secondaryBannerIdToComponentMap = {
  '1963163644926980098': PromotionBuyOneGetOne
}

// 需要检测的banner ID
const targetBannerId = '1963163644926980098' // PromotionBuyOneGetOne

// 从homeData中获取指定ID的banner数据
const targetBanner = computed(() => {
  const banners = homeData.value.banners || []
  return banners.find(banner => banner.id === targetBannerId)
})

// 获取banner数据（使用真实数据或默认数据）
const bannerData = computed(() => {
  if (targetBanner.value) {
    return targetBanner.value
  }
  // 如果没有找到真实数据，返回null或默认数据
  return null
})

// 解析次级banner组件
const resolveSecondaryBannerComponent = bannerId => {
  const component = secondaryBannerIdToComponentMap[bannerId]
  if (!component) {
    console.warn(`SecondaryBanner.vue: No component mapped for banner ID: ${bannerId}`)
    return null
  }
  return component
}

// 判断是否应该显示次级banner
const shouldShowSecondaryBanner = computed(() => {
  // 只有当找到指定ID的banner数据时才显示
  return !!bannerData.value
})

// 处理次级banner点击
const handleSecondaryBannerClick = banner => {
  // 检查登录状态（根据需要可以调整白名单逻辑）
  const whiteList = ['1923254591629246465'] // 次级banner的白名单，参照主banner逻辑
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
  name: 'SecondaryBanner'
})
</script>

<style lang="scss" scoped>
.secondary-banner-container {
  position: relative;
  width: 100%;
  padding: 0 14px;
  margin-bottom: 16px;
  font-family: Poppins;

  *:not(.van-icon, .van-icon *) {
    font-family: Poppins;
  }
}

.secondary-banner-card {
  position: relative;
  width: 100%;
  border-radius: 10px;
  border: 0.5px solid rgb(76 84 100 / 50%);
}

// Loading样式
.loading-container {
  width: 100%;
}

.loading-card {
  position: relative;
  width: 100%;
  aspect-ratio: 347 / 60;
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
</style>
