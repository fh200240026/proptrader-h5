<template>
  <div class="pc-banner-container">
    <div class="pc-banner-content">
      <van-swipe
        class="pc-banner-swipe"
        :autoplay="3000"
        :show-indicators="true"
        indicator-color="#fff"
        @change="handleSwiperChange"
      >
        <van-swipe-item
          v-for="banner in homeData.banners"
          :key="banner.id"
          v-loading="{
            show: homeDataLoading,
            height: '600px'
          }"
        >
          <component
            :is="resolveBannerComponent(banner.id)"
            :banner-data="banner"
            @handleBannerClick="handleBannerClick"
          />
        </van-swipe-item>
      </van-swipe>
    </div>
  </div>
</template>

<script setup>
import { useHomeNewStore } from '@/stores/home-new'
import { useHomeDataStore } from '@/stores/home-data'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { ref, watch, onMounted, computed, defineAsyncComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import { useThemeColor } from '@/composables/useThemeColor'
import { useAuthStore } from '@/stores/auth-dialog'

defineOptions({
  name: 'BannerPC'
})

const router = useRouter()
const homeNewStore = useHomeNewStore()
const homeDataStore = useHomeDataStore()
const { homeData, loading: homeDataLoading } = storeToRefs(homeNewStore)
const { homeData: detailHomeData } = storeToRefs(homeDataStore)
const { checkIsLogin } = useAuthStore()
const { t } = useI18n()

const isFirstLoad = ref(true)
const currentBannerIndex = ref(0)

// 使用 useThemeColor hook
const { setThemeColor } = useThemeColor()

// 异步加载Banner组件
const BannerAffiliate = defineAsyncComponent(() => import('./banner/BannerAffiliate.vue'))
const BannerFree2000 = defineAsyncComponent(() => import('./banner/BannerFree2000.vue'))
const BannerBuy1Get1 = defineAsyncComponent(() => import('./banner/BannerBuy1Get1.vue'))
const BannerService = defineAsyncComponent(() => import('./banner/BannerService.vue'))

// Banner ID 到组件的映射
const bannerIdToComponentMap = {
  '1917420858330189825': BannerAffiliate,
  '1909187405554044930': BannerFree2000,
  '1920761522598105089': BannerBuy1Get1,
  '1923254591629246465': BannerService
}

// 根据Banner ID解析对应的组件
const resolveBannerComponent = bannerId => {
  const component = bannerIdToComponentMap[bannerId]
  if (!component) {
    console.warn(
      `Banner.vue: No component mapped for banner ID: ${bannerId}. Please check bannerIdToComponentMap.`
    )
  }
  return component || null // Return null if no mapping or fallback
}

// 处理轮播切换事件
const handleSwiperChange = async index => {
  currentBannerIndex.value = index
}

// 处理Banner点击事件
const handleBannerClick = async banner => {
  const link = banner?.link || {}
  const { type, content, id } = link

  if (type === 'course') {
    router.push({ name: 'course-detail', params: { courseId: content } })
  } else if (type === 'link') {
    window.open(content, '_blank')
  } else if (type === 'article') {
    router.push({ name: 'article-detail', params: { articleId: content } })
  } else if (type === 'challenge') {
    if (checkIsLogin()) {
      router.push({ name: 'challenge-detail', params: { challengeId: content } })
    }
  } else if (type === 'certification') {
    router.push('/certification')
  } else if (type === 'affiliate-program') {
    router.push('/affiliate-program')
  }
}

// 更新当前主题色
watch(
  () => currentBannerIndex.value,
  newIndex => {
    // 这里可以根据需要设置主题色
    // 暂时使用默认主题色
    setThemeColor('#003640')
  }
)
</script>

<style lang="scss" scoped>
.pc-banner-container {
  position: relative;
  width: 100%;
  margin: 0 auto;
  max-width: 1920px;
}

.pc-banner-content {
  position: relative;
  width: 100%;
  overflow: hidden;
}

.pc-banner-swipe {
  max-height: 600px;

  :deep(.van-swipe__indicators) {
    bottom: 24px;

    .van-swipe__indicator {
      width: 12px;
      height: 12px;
      opacity: 0.6;
      margin: 0 6px;

      &--active {
        opacity: 1;
        background-color: #fff;
      }
    }
  }
}

// 响应式样式
@media (width <= 1600px) {
  .pc-banner-swipe {
    max-height: 550px;
  }
}

@media (width <= 1280px) {
  .pc-banner-swipe {
    max-height: 500px;
  }
}

@media (width <= 1024px) {
  .pc-banner-swipe {
    max-height: 450px;
  }
}
</style>
