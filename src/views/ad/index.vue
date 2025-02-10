<template>
  <div class="ad-container">
    <div class="store-container">
      <AppHeader />
      <main class="main-content">
        <AppInfo />
        <Screenshots />
        <AboutApp />
        <DataSecurity />
        <RateApp />
        <RatingsAndReviews />
        <!-- <WhatsNew /> -->
        <AppSupport />
        <Footer />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import AppInfo from './components/AppInfo.vue'
import Screenshots from './components/Screenshots.vue'
// import WhatsNew from './components/WhatsNew.vue'
import AboutApp from './components/AboutApp.vue'
import DataSecurity from './components/DataSecurity.vue'
import RateApp from './components/RateApp.vue'
import RatingsAndReviews from './components/RatingsAndReviews.vue'
import AppSupport from './components/AppSupport.vue'
import Footer from './components/Footer.vue'
import { saveProLandingPageTimeLogApi } from '@/server/api/save-pro-landing-page-time-log'

const router = useRouter()
const isMobile = ref(false)
const heartbeatTimer = ref(null)
const landingPageLogId = ref(null)

const checkMobile = () => {
  isMobile.value = window.innerWidth <= 600
}

// 初始化落地页停留时间记录
const initLandingPageTimeLog = async () => {
  try {
    const response = await saveProLandingPageTimeLogApi({})
    if (response?.data?.id) {
      landingPageLogId.value = response.data.id
      startHeartbeat()
    }
  } catch (error) {
    console.error('Failed to init landing page time log:', error)
  }
}

// 开始心跳检测
const startHeartbeat = () => {
  // 每3秒发送一次心跳
  heartbeatTimer.value = setInterval(async () => {
    if (landingPageLogId.value) {
      try {
        await saveProLandingPageTimeLogApi({
          id: landingPageLogId.value
        })
      } catch (error) {
        console.error('Failed to update landing page time log:', error)
      }
    }
  }, 3000)
}

onMounted(() => {
  checkMobile()
  window.addEventListener('resize', checkMobile)
  // 初始化落地页停留时间记录
  // initLandingPageTimeLog()
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
  // 清除心跳定时器
  if (heartbeatTimer.value) {
    clearInterval(heartbeatTimer.value)
    heartbeatTimer.value = null
  }
})
</script>

<style lang="scss" scoped>
.ad-container {
  position: relative;
  height: 100%;
  background-color: #fff;
  font-family: $font-family-ad;

  * {
    font-family: inherit;
    text-rendering: optimizelegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: antialiased;
    -webkit-tap-highlight-color: transparent;
  }
}

.store-container {
  background: #fff;
  -webkit-font-smoothing: antialiased;
}

.main-content {
  position: absolute;
  z-index: 2;
  width: 100%;
  height: 100%;
  margin: 0 auto;
  padding: 24px;
  background-color: #fff;
  inset: 0;
  scroll-behavior: auto;
  padding-bottom: calc(env(safe-area-inset-bottom));
  padding-bottom: calc(constant(safe-area-inset-bottom));
  overflow: hidden auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: none;
  max-width: 1400px;
  padding-top: 48px;

  &::-webkit-scrollbar {
    display: none;
  }

  @media (width <= 600px) {
    padding-bottom: calc(56px + 16px);
  }
}
</style>
