<template>
  <div class="home-main">
    <div class="scroll-wrapper" ref="keepScrollWrapper">
      <div class="scroll-content">
        <notification />
        <banner />
        <div class="promotion-box" data-target="promotion-box">
          <div class="promotion-content">
            <div class="promotion-amount">$1000</div>
            <div class="promotion-label">Challenge</div>
          </div>
        </div>
        <why-choose-us />
        <!-- <account-size :showBtn="showBtn" /> -->
        <trader-testimonials />
        <global-earnings />
        <community-reviews />
        <div class="bottom-space"></div>
      </div>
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
// import AccountSize from './components/AccountSize.vue'
import Notification from './components/Notification.vue'
import Banner from './components/Banner.vue'
import WhyChooseUs from './components/WhyChooseUs.vue'
import TraderTestimonials from './components/TraderTestimonials.vue'
import GlobalEarnings from './components/GlobalEarnings.vue'
import CommunityReviews from './components/CommunityReviews.vue'

import { onActivated, onBeforeUnmount, ref } from 'vue'
import { useHomeNewStore } from '@/stores/home-new'
import { useKeepScroll } from '@/composables/useKeepScroll'
import { saveProBurialPointLogApi } from '@/server/api/save-pro-burial-point-log'
import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'

const { t } = useI18n()
defineOptions({
  name: 'HomeMain'
})

const { keepScrollWrapper } = useKeepScroll()
const showBtn = ref(true)
const homeNewStore = useHomeNewStore()
const homeLoading = ref(false)

// 获取首页数据
const fetchHomeData = async () => {
  try {
    homeLoading.value = true
    await homeNewStore.fetchHomeData()
  } catch (error) {
    console.error('获取首页数据失败:', error)
  } finally {
    homeLoading.value = false
  }
}

const scrollFunc = e => {
  // 判断距离底部60px时隐藏按钮
  if (e.target.scrollTop + e.target.clientHeight >= e.target.scrollHeight - 100) {
    showBtn.value = false
  } else {
    showBtn.value = true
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

onBeforeUnmount(() => {
  // 取消监听滚动条
  if (keepScrollWrapper.value) {
    keepScrollWrapper.value.removeEventListener('scroll', scrollFunc)
  }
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

  .promotion-box {
    position: relative;
    z-index: 10;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 70px;
    height: 70px;
    margin: -35px auto 15px;
    background: linear-gradient(168deg, #f1f002 30%, #fab101 70%);
    border-radius: 10px;
    border: 1px solid #fff;
    box-shadow: 0 2px 8px rgb(0 0 0 / 20%);

    .promotion-content {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;

      .promotion-amount {
        color: #76380b;
        font-family: $font-family-sf-heavy;
        font-size: 16px;
        font-weight: 900;
        line-height: 1;
      }

      .promotion-label {
        color: #76380b;
        font-family: $font-family-sf;
        font-size: 12px;
        font-weight: 600;
        line-height: 1;
        margin-top: 4px;
      }
    }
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

  .bottom-space {
    height: 50px;
  }
}
</style>
