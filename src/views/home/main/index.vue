<template>
  <div class="home-main">
    <div class="scroll-wrapper" ref="keepScrollWrapper">
      <div class="scroll-content">
        <page-header-bar />
        <banner-item />
        <account-size :showBtn="showBtn" />
        <MessageBar />
      </div>
    </div>
    <!--   <div class="scroll-content">
        <div class="banner-bg">
          <challenge-header />
          <challenge-stats />
          <quick-actions />
        </div>

        <notice-bar :messages="homeStore.homeData.notifications" />
        <coupon-list :loading="homeLoading" :coupons="homeStore.homeData.coupons" />
        <vebson-prop-challenge />
        <div class="start-challenge">
          <van-button
            type="primary"
            class="challenge-btn"
            :loading="startChallengeLoading"
            :disabled="startChallengeLoading"
            @click="handleStartChallenge"
            >{{ TEXTS.BUTTONS.START_CHALLENGE }}</van-button
          >
        </div>
      </div>
    </div>
    <tab-bar /> -->
    <ad-dialog />
  </div>
  <tab-bar />
</template>

<script setup name="HomeMain">
import PageHeaderBar from '@/components/common/PageHeaderBar.vue'
import MessageBar from '@/components/common/MessageBar.vue'
// import AdDialog from '@/components/common/AdDialog.vue'
import AdDialog from '@/components/common/AdDialog/index.vue'
import BannerItem from './components/BannerItem.vue'
import AccountSize from './components/AccountSize.vue'
// import ChallengeHeader from './components/ChallengeHeader.vue'
// import ChallengeStats from './components/ChallengeStats.vue'
// import QuickActions from './components/QuickActions.vue'
// import CouponList from './components/CouponList.vue'
// import VebsonPropChallenge from './components/vebson-prop-challenge/index.vue'
import TabBar from '@/components/common/TabBar.vue'
// import NoticeBar from '@/components/common/NoticeBar.vue'
// import TouchButton from '@/components/common/TouchButton.vue'
// import InstallPWAButton from '@/components/common/InstallPWAButton.vue'
import { onActivated, onBeforeUnmount, ref } from 'vue'
// import { useRoute, useRouter } from 'vue-router'
// import { ROUTES } from '@/constants/routes'
// import { TEXTS } from '@/constants/texts'
import { useHomeNewStore } from '@/stores/home-new'
import { useKeepScroll } from '@/composables/useKeepScroll'
import { saveProBurialPointLogApi } from '@/server/api/save-pro-burial-point-log'
import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'

defineOptions({
  name: 'HomeMain'
})

// const router = useRouter()
// const route = useRoute()
// const startChallengeLoading = ref(false)
// const isTouched = ref(false)
// const scroll = ref(null)
const { keepScrollWrapper } = useKeepScroll()
const showBtn = ref(true)
const homeNewStore = useHomeNewStore()
const homeLoading = ref(false)
// let isFirstMount = true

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

// // 初始化
// const initializeComponent = async () => {
//   if (isFirstMount) {
//     await fetchHomeData()
//     isFirstMount = false
//   }
// }

// onMounted(() => {
//   console.log('HomeMain onMounted - isFirstMount:', isFirstMount)
//   initializeComponent()
// })

// onActivated(() => {
//   console.log('HomeMain onActivated - isFirstMount:', isFirstMount)
//   // 只有非首次加载时才重新获取数据
//   if (!isFirstMount) {
//     fetchHomeData()
//   }
// })

// onBeforeUnmount(() => {
//   console.log('HomeMain onBeforeUnmount')
//   if (scroll.value) {
//     scroll.value.destroy()
//   }
// })

// onDeactivated(() => {
//   console.log('HomeMain onDeactivated')
//   // 重置 loading 状态
//   homeLoading.value = false
// })

// const handleStartChallenge = async () => {
//   try {
//     startChallengeLoading.value = true
//     await router.push({ name: ROUTES.ADD_CHALLENGE })
//   } finally {
//     startChallengeLoading.value = false
//   }
// }

// const scrollFunc = e => {
//   // 判断距离底部60px时隐藏按钮
//   if (e.target.scrollTop + e.target.clientHeight >= e.target.scrollHeight - 100) {
//     // do something
//     showBtn.value = false
//   } else {
//     showBtn.value = true
//   }
// }

onActivated(() => {
  // 监听滚动条
  keepScrollWrapper.value.addEventListener('scroll', scrollFunc)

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
  keepScrollWrapper.value.removeEventListener('scroll', scrollFunc)
})
</script>

<style lang="scss" scoped>
.home-main {
  position: relative;
  width: 100vw;
  height: 100%;
  background-color: $bg-dark-1;
  overflow: hidden;
  touch-action: none;
  overscroll-behavior: none;

  .scroll-wrapper {
    position: absolute;
    z-index: 1;
    inset: 0;
    overflow: auto;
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
    padding-bottom: 80px;
    overscroll-behavior: none;
    position: relative;
    z-index: 1;
  }

  .banner-bg {
    position: relative;
    z-index: 100;
    width: 100%;
  }

  .start-challenge {
    display: flex;
    justify-content: center;
    align-items: center;

    // margin: 0 16px;

    .challenge-btn {
      width: 200px;
      height: 44px;
      background: $primary-color;
      font-family: $font-family-semibold;
      font-size: 18px;
      border-radius: 22px;

      &:active {
        opacity: 0.8;
      }
    }
  }
}
</style>
