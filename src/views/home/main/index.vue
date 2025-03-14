<template>
  <div class="home-main" ref="homeMainRef">
    <div class="scroll-wrapper" ref="keepScrollWrapper">
      <div class="scroll-content">
        <notification />
        <banner />
        <why-choose-us />
        <account-size />
        <trader-testimonials />
        <global-earnings />
        <community-reviews />
        <div class="bottom-space"></div>
      </div>
    </div>
    <div class="start-challenge-container" v-show="showBtn">
      <start-challenge-button />
    </div>
    <ad-dialog />
  </div>
  <tab-bar />
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import PageHeaderBar from '@/components/common/PageHeaderBar.vue'
import AdDialog from '@/components/common/AdDialog/index.vue'
import TabBar from '@/components/common/TabBar.vue'
import StartChallengeButton from '@/views/home/main/components/StartChallengeButton.vue'
import AccountSize from './components/AccountSize.vue'
import Notification from './components/Notification.vue'
import Banner from './components/Banner.vue'
import WhyChooseUs from './components/WhyChooseUs.vue'
import TraderTestimonials from './components/TraderTestimonials.vue'
import GlobalEarnings from './components/GlobalEarnings.vue'
import CommunityReviews from './components/CommunityReviews.vue'

import { onActivated, onBeforeUnmount, ref, onMounted } from 'vue'
import { useHomeNewStore } from '@/stores/home-new'
import { useHomeDataStore } from '@/stores/home-data'
import { useKeepScroll } from '@/composables/useKeepScroll'
import { saveProBurialPointLogApi } from '@/server/api/save-pro-burial-point-log'
import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'

const { t } = useI18n()
defineOptions({
  name: 'HomeMain'
})

const { keepScrollWrapper } = useKeepScroll()
const homeNewStore = useHomeNewStore()
const homeDataStore = useHomeDataStore()
const homeLoading = ref(false)
const homeMainRef = ref(null)

// 获取首页数据
const fetchHomeData = async () => {
  try {
    homeLoading.value = true
    await Promise.all([homeNewStore.fetchHomeData(), homeDataStore.fetchHomeData()])
  } catch (error) {
    console.error('获取首页数据失败:', error)
  } finally {
    homeLoading.value = false
  }
}

onActivated(() => {
  // 获取首页数据
  fetchHomeData()

  // 访问首页埋点
  Promise.resolve(
    saveProBurialPointLogApi({
      pointType: BURIAL_POINT_TYPE.PV_HOME_PAGE,
      type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.PV_HOME_PAGE]
    })
  )
})
</script>

<style lang="scss" scoped>
.home-main {
  position: relative;
  width: 100vw;
  height: 100%;

  // background-color: $bg-dark-1;
  overflow: hidden;
  touch-action: none;
  overscroll-behavior: none;
  background: linear-gradient(180deg, #082535 2%, #0b2334 41%);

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

  .bottom-space {
    height: 50px;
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
