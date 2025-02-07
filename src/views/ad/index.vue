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
        <WhatsNew />
        <AppSupport />
        <Footer />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { PROP_IS_FIRST } from '@/constants/enums'
import AppHeader from './components/AppHeader.vue'
import AppInfo from './components/AppInfo.vue'
import Screenshots from './components/Screenshots.vue'
import WhatsNew from './components/WhatsNew.vue'
import AboutApp from './components/AboutApp.vue'
import DataSecurity from './components/DataSecurity.vue'
import RateApp from './components/RateApp.vue'
import RatingsAndReviews from './components/RatingsAndReviews.vue'
import AppSupport from './components/AppSupport.vue'
import Footer from './components/Footer.vue'

const router = useRouter()
const isMobile = ref(false)

const checkMobile = () => {
  isMobile.value = window.innerWidth <= 600
}

onMounted(() => {
  // 判断是否第一次进入系统
  // const isFirstEnter = localStorage.getItem(PROP_IS_FIRST)
  // console.log('isFirstEnter: ', isFirstEnter)
  // if (isFirstEnter === 'false') {
  //   router.replace({ name: ROUTES.HOME })
  //   return
  // }

  checkMobile()
  window.addEventListener('resize', checkMobile)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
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
  z-index: 1;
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
