<template>
  <!-- <TheHeader /> -->
  <motion.div
    class="home-new-page"
    :initial="{ opacity: 0 }"
    :animate="{ opacity: 1 }"
    :transition="{ duration: 0.8 }"
  >
    <!-- Background gradient effects -->
    <motion.div
      class="background-gradient"
      :initial="{ opacity: 0, scale: 1.1 }"
      :animate="{ opacity: 1, scale: 1 }"
      :transition="{ duration: 1.2, ease: 'easeOut' }"
    />

    <HeroSection />
    <StatsSection />
    <HowItWorks />
    <AccountSection />
    <PlatformSection />
    <PromotionsSection />
    <RewardingTradersSection />
    <CommunityReviews />
    <SocialSection />
    <!-- <RecentHighlightsSection /> -->
  </motion.div>
  <TheFooter />
  <tab-bar />
</template>

<script setup>
import { motion } from 'motion-v'
// import TheHeader from '@/components/layout/TheHeader.vue'
import TheFooter from '@/components/layout/TheFooter.vue'
import TabBar from '@/components/common/TabBar.vue'
import StatsSection from './components/StatsSection.vue'
import HowItWorks from './components/HowItWorks.vue'
import HeroSection from './components/HeroSection.vue'
import PlatformSection from './components/PlatformSection.vue'
import PromotionsSection from './components/PromotionsSection.vue'
import RewardingTradersSection from './components/RewardingTradersSection.vue'
import SocialSection from './components/SocialSection.vue'
import RecentHighlightsSection from './components/RecentHighlightsSection.vue'
import CommunityReviews from './components/CommunityReviews.vue'
import AccountSection from './components/AccountSection.vue'
import { onActivated, onMounted } from 'vue'
import { useHomeDataStore } from '@/stores/home-data'
import { useHomeNewStore } from '@/stores/home-new'

defineOptions({
  name: 'HomeNewMobile'
})

const homeDataStore = useHomeDataStore()
const homeNewStore = useHomeNewStore()

const fetchAllHomeData = async () => {
  try {
    await Promise.all([homeNewStore.fetchHomeData(), homeDataStore.fetchHomeData()])
  } catch (error) {
    console.error('获取首页数据失败:', error)
  }
}

onMounted(() => {
  fetchAllHomeData()
})

onActivated(() => {
  // 再次检查数据，如果需要则刷新
  if (!homeDataStore.homeData || !homeNewStore.homeData) {
    fetchAllHomeData()
  }
})
</script>

<style lang="scss" scoped>
// 颜色变量
$primary-blue: #3b82f6;
$primary-blue-dark: #1d4ed8;
$primary-blue-darker: #1e40af;
$primary-blue-light: #60a5fa;
$blue-300: #93c5fd;
$slate-900: #0f172a;
$slate-800: #1e293b;
$white: #fff;
$gray-light: #e2e8f0;

// 基础页面样式
.home-new-page {
  position: relative;
  min-height: 100dvh;
  overflow: hidden;
  font-family: Poppins;
  line-height: normal;

  * {
    font-family: Poppins;
  }
}

.background-gradient {
  position: absolute;

  // height: 100dvh;
  z-index: 10;
  height: 10.8rem;
  margin: 0 auto;
  inset: 0;
  max-width: 19.2rem;
  background-image: url('@/assets/images/home/banner-background.webp');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

:deep(.section-title) {
  background: linear-gradient(91deg, #fff 34.23%, #93b7ff 51.88%, #fff 66.89%);
  font-size: 0.6rem;
  font-weight: 600;
  text-align: center;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  max-width: 100%;
}

:deep(.section-subtitle) {
  color: #8297c0;
  font-size: 0.2rem;
  font-weight: 400;
  text-align: center;
  opacity: 0.8;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
  max-width: 100%;
}
</style>
