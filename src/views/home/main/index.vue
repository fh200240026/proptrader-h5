<template>
  <div class="home-main" ref="homeMainRef">
    <div class="home-fixed-logo-container">
      <img src="@/assets/images/logo/logo-text-gradient.png" alt="Logo" class="home-fixed-logo" />
      <!-- 兼容透明通道：移动设备推荐使用HEVC编码的MP4格式，PC设备推荐使用WebM格式 -->
      <!-- <video alt="Logo" class="home-fixed-logo-video" autoplay loop muted playsinline>
        <source v-if="isPC" src="@/assets/video/logo.webm" type="video/webm" />
        <source v-else src="@/assets/video/logo.mp4" type="video/mp4" />
      </video> -->
    </div>
    <top-ticker-bar />
    <div class="scroll-wrapper" ref="keepScrollWrapper">
      <div class="scroll-content">
        <!-- <notification /> -->
        <!-- <banner /> -->
        <!-- <why-choose-us /> -->
        <!-- <secondary-banner /> -->
        <intro />
        <promotion-banner />
        <download-platforms />
        <account-size />
        <trader-testimonials />
        <trading-platforms />
        <global-earnings />
        <community-reviews />
        <icon-links />

        <!-- 联系方式和地址信息 -->
        <contact-info />
      </div>
    </div>
    <home-popups-dialog v-if="showAdDialog" />
  </div>
  <tab-bar />
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import PageHeaderBar from '@/components/common/PageHeaderBar.vue'
import HomePopupsDialog from './components/popups/HomePopupsDialog.vue'
import TabBar from '@/components/common/TabBar.vue'
import AccountSize from './components/AccountSize.vue'
import Intro from './components/Intro.vue'
import PromotionBanner from './components/PromotionBanner.vue'
import DownloadPlatforms from './components/DownloadPlatforms.vue'
import Notification from './components/Notification.vue'
import Banner from './components/Banner.vue'
import SecondaryBanner from './components/SecondaryBanner.vue'
import WhyChooseUs from './components/WhyChooseUs.vue'
import TraderTestimonials from './components/TraderTestimonials.vue'
import TradingPlatforms from './components/TradingPlatforms.vue'
import GlobalEarnings from './components/GlobalEarnings.vue'
import CommunityReviews from './components/CommunityReviews.vue'
import IconLinks from './components/IconLinks.vue'
import ContactInfo from './components/ContactInfo.vue'
import TopTickerBar from './components/TopTickerBar.vue'

import { onActivated, onBeforeUnmount, ref, onMounted, nextTick } from 'vue'
import { useHomeNewStore } from '@/stores/home-new'
import { useHomeDataStore } from '@/stores/home-data'
import { useKeepScroll } from '@/composables/useKeepScroll'
import { saveProBurialPointLogApi } from '@/server/api/save-pro-burial-point-log'
import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'
import { useRouter, useRoute } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { _isPCDevice } from '@/utils'

const { t } = useI18n()
defineOptions({
  name: 'HomeMain'
})

const { keepScrollWrapper } = useKeepScroll()
const homeNewStore = useHomeNewStore()
const homeDataStore = useHomeDataStore()
const homeLoading = ref(false)
const homeMainRef = ref(null)
const router = useRouter()
const route = useRoute()
const showAdDialog = ref(false) // 初始设置为false，不显示AdDialog
const isPC = _isPCDevice()
// 获取首页数据
const fetchAllHomeData = async () => {
  try {
    homeLoading.value = true
    await Promise.all([homeNewStore.fetchHomeData(), homeDataStore.fetchHomeData()])
    // 数据加载完成后才显示AdDialog
    showAdDialog.value = true
  } catch (error) {
    console.error('Failed to fetch home data:', error)
  } finally {
    homeLoading.value = false
  }
}

// 检查是否是从登录页跳转来的
const isFromLogin = () => {
  return router.currentRoute.value.meta?.fromRoute === ROUTES.LOGIN
}

// 发送埋点数据
const sendBurialPoint = () => {
  Promise.resolve(
    saveProBurialPointLogApi({
      pointType: BURIAL_POINT_TYPE.PV_HOME_PAGE,
      type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.PV_HOME_PAGE]
    })
  )
}

// 在组件挂载时获取数据
onMounted(async () => {
  await fetchAllHomeData()
  // 发送埋点数据
  sendBurialPoint()
})

onActivated(async () => {
  await fetchAllHomeData()
})
</script>

<style lang="scss" scoped>
.home-main {
  position: relative;
  width: 100%;
  height: 100%;
  margin-top: calc(env(safe-area-inset-top));
  margin-top: calc(constant(safe-area-inset-top));

  // background: linear-gradient(180deg, #003640 37%, #074854 100%);
  background: #020b1d;
  overflow: hidden;
  touch-action: none;
  overscroll-behavior: none;

  // .fixed-logo {
  //   position: absolute;
  //   top: -32px;
  //   left: -4px;
  //   z-index: 100;
  //   width: 100px;
  //   height: auto;
  //   object-fit: contain;
  // }

  .home-fixed-logo-container {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    width: 100%;

    // height: 36px;
    height: 40px;
    padding: 0 4px;

    // backdrop-filter: blur(8px) brightness(0.9) contrast(0.9) grayscale(0) hue-rotate(0deg) invert(0)
    //   opacity(0.9) saturate(0.9) sepia(0);

    backdrop-filter: blur(8px);
    mask-image: linear-gradient(90deg, #000, #000 150px, transparent 300px);
  }

  .home-fixed-logo {
    margin-left: 5px;
    height: 21px;
    object-fit: contain;
  }

  .home-fixed-logo-video {
    height: 80px;
    margin-top: -2px;
    object-fit: contain;
  }

  .scroll-wrapper {
    position: absolute;
    z-index: 1;
    inset: 0;
    overflow: hidden auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: none;
    scroll-behavior: auto;
    padding-bottom: calc(env(safe-area-inset-bottom) + 45px);

    &::-webkit-scrollbar {
      display: none;
    }
  }

  .scroll-content {
    min-height: 100%;
    padding-bottom: 25px;
    overscroll-behavior: none;
    position: relative;
    z-index: 1;
  }

  .start-challenge-container {
    position: fixed;
    bottom: calc(60px + env(safe-area-inset-bottom));
    left: 0;
    z-index: 99;
    display: flex;
    justify-content: center;
    width: 100%;
    padding: 0 20px;
    transition:
      transform 0.3s ease,
      opacity 0.3s ease;
  }
}
</style>
