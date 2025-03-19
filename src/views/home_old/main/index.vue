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
    <!-- <ad-dialog /> -->
  </div>
  <tab-bar />
</template>

<script setup name="HomeMain">
import { useI18n } from 'vue-i18n'
import PageHeaderBar from '@/components/common/PageHeaderBar.vue'
import MessageBar from '@/components/common/MessageBar.vue'
// import AdDialog from '@/components/common/AdDialog/index.vue'
import BannerItem from './components/BannerItem.vue'
import AccountSize from './components/AccountSize.vue'
import TabBar from '@/components/common/TabBar.vue'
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
  console.log('fetchHomeData: ', 1111111)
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
    // do something
    showBtn.value = false
  } else {
    showBtn.value = true
  }
}

onActivated(() => {
  // 监听滚动条
  // keepScrollWrapper.value.addEventListener('scroll', scrollFunc)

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
    padding-bottom: 25px;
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
