<template>
  <div class="home-main">
    <div class="scroll-wrapper" ref="keepScrollWrapper">
      <div class="scroll-content">
        <div class="banner-bg">
          <challenge-header />
          <challenge-stats />
          <quick-actions />
        </div>

        <!-- <notice-bar :messages="homeStore.homeData.notifications" /> -->
        <!-- <coupon-list :loading="homeLoading" :coupons="homeStore.homeData.coupons" /> -->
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

    <!-- <install-p-w-a-button /> -->
  </div>

  <!-- 右侧固定悬浮下载容器 -->
  <Transition name="fade">
    <div v-show="showFixedDownload" class="fixed-download" @click="handleDownloadApp">
      <div class="download-icon">
        <img :src="installAppIcon" alt="download app" class="icon" />
      </div>
      <div class="download-text">{{ TEXTS.BUTTONS.DOWNLOAD_APP }}</div>
    </div>
  </Transition>

  <!-- 下载选择弹窗 -->
  <info-dialog
    v-model="showDownloadDialog"
    :height="250"
    :show-actions="true"
    :confirm-text="TEXTS.BUTTONS.DOWNLOAD_APP"
    :cancel-text="TEXTS.BUTTONS.CONTINUE_BROWSER"
    class="download-dialog"
    @confirm="handleDownloadApp"
    @cancel="handleContinueBrowser"
  >
    <div class="download-dialog-content">
      {{ TEXTS.AD.DOWNLOAD_APP_CONTENT }}
    </div>
  </info-dialog>
</template>

<script setup name="AdMain">
import ChallengeHeader from './components/ChallengeHeader.vue'
import ChallengeStats from './components/ChallengeStats.vue'
import QuickActions from './components/QuickActions.vue'
import CouponList from './components/CouponList.vue'
import VebsonPropChallenge from './components/vebson-prop-challenge/index.vue'
import NoticeBar from '@/components/common/NoticeBar.vue'
import TouchButton from '@/components/common/TouchButton.vue'
import InstallPWAButton from '@/components/common/InstallPWAButton.vue'
import InfoDialog from '@/components/common/InfoDialog.vue'
import installAppIcon from '@/assets/images/install-app.png'
import {
  onActivated,
  onDeactivated,
  onBeforeUnmount,
  ref,
  onMounted,
  defineAsyncComponent,
  nextTick,
  watch
} from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { TEXTS } from '@/constants/texts'
import { useHomeStore } from '@/stores/home'
import { useKeepScroll } from '@/composables/useKeepScroll'
import { asyncWindowOpen } from '@/utils/window-utils'
import { saveProBurialPointLogApi } from '@/server/api/save-pro-burial-point-log'
import { getDeviceId } from '@/utils/device'
import { getAppDownloadLinkApi } from '@/server/api/get-app-download-link'
import { showToast } from 'vant'
import Cookies from 'js-cookie'
import { useAdjustStore, adjustEventKeys } from '@/stores/adjust'

defineOptions({
  name: 'AdMain'
})

const router = useRouter()
const route = useRoute()
const startChallengeLoading = ref(false)
const isTouched = ref(false)
const scroll = ref(null)
const homeStore = useHomeStore()
const homeLoading = ref(false)
const { keepScrollWrapper } = useKeepScroll()
let isFirstMount = true

const showDownloadDialog = ref(false)
const downloadLink = ref('')
const startChallengeRef = ref(null)
const showFixedDownload = ref(true)
// 埋点
const { sendEvent } = useAdjustStore()
// 初始化埋点
sendEvent(adjustEventKeys.VIEW)

// 创建 MutationObserver 实例
let observer = null

// 获取首页数据
const fetchHomeData = async () => {
  try {
    homeLoading.value = true
    // await homeStore.fetchHomeData()
  } catch (error) {
    console.log('error: ', error)
  } finally {
    homeLoading.value = false
  }
}

// 获取下载链接
const fetchDownloadLink = async () => {
  try {
    const channelCode = getChannelCode()
    const { data } = await getAppDownloadLinkApi({
      proChannelCode: channelCode
    })
    downloadLink.value = data
  } catch (error) {
    console.error('Failed to fetch download link:', error)
    showToast(TEXTS.AD.ERRORS.FETCH_FAILED)
  }
}

// 初始化
const initializeComponent = async () => {
  if (isFirstMount) {
    await fetchHomeData()
    await fetchDownloadLink()
    isFirstMount = false
  }
}

onMounted(() => {
  console.log('AdMain onMounted - isFirstMount:', isFirstMount)
  // 移除token
  Cookies.remove('VEBSON_PROP_TRADER_TOKEN')
  initializeComponent()
  saveProBurialPointLog(0) // 0 表示访问

  // 初始化 MutationObserver
  initIntersectionObserver()
})

onActivated(() => {
  console.log('AdMain onActivated - isFirstMount:', isFirstMount)
  Cookies.remove('VEBSON_PROP_TRADER_TOKEN')
  // 只有非首次加载时才重新获取数据
  if (!isFirstMount) {
    fetchHomeData()
  }
})

onBeforeUnmount(() => {
  console.log('AdMain onBeforeUnmount')
  if (scroll.value) {
    scroll.value.destroy()
  }
  // 清理 observer
  if (observer) {
    observer.disconnect()
    observer = null
  }
})

onDeactivated(() => {
  console.log('AdMain onDeactivated')
  // 重置 loading 状态
  homeLoading.value = false
})

// 获取渠道码
const getChannelCode = () => {
  const path = window.location.pathname
  const search = window.location.search
  console.log('path: ', path)
  console.log('search: ', search)

  // 先检查 URL 参数中是否包含 channelCode
  const searchParams = new URLSearchParams(search)
  const queryChannelCode = searchParams.get('channelCode')
  if (queryChannelCode) {
    return queryChannelCode
  }

  // 如果 URL 参数中没有，则检查路径中是否包含 channelCode
  const match = path.match(/\/ad\/channelCode=([^/]+)/)
  return match ? match[1] : 'prop'
}

// 保存埋点日志
const saveProBurialPointLog = async pointType => {
  try {
    const channelCode = getChannelCode()
    await saveProBurialPointLogApi({
      deviceId: await getDeviceId(),
      proChannelCode: channelCode,
      pointType
    })
  } catch (error) {
    console.error('Failed to save burial point log:', error)
    // 埋点错误不需要提示给用户
  }
}

// 处理下载APP
const handleDownloadApp = async () => {
  try {
    sendEvent(adjustEventKeys.DOWNLOAD)
    if (downloadLink.value) {
      await saveProBurialPointLog(1) // 1 表示安装/下载
      asyncWindowOpen(downloadLink.value, false)
    } else {
      // 如果缓存的链接不存在,重新获取一次
      await fetchDownloadLink()
      if (downloadLink.value) {
        await saveProBurialPointLog(1)
        asyncWindowOpen(downloadLink.value, false)
      } else {
        console.error('Download link not available')
        showToast(TEXTS.AD.ERRORS.LINK_NOT_AVAILABLE)
      }
    }
  } catch (error) {
    console.error('Failed to handle download:', error)
    showToast(TEXTS.AD.ERRORS.HANDLE_FAILED)
  }
}

// 继续使用浏览器
const handleContinueBrowser = async () => {
  showDownloadDialog.value = false
  const channelCode = getChannelCode()
  await router.push({
    name: ROUTES.REGISTER,
    query: { channelCode }
  })
}

const handleStartChallenge = async () => {
  try {
    startChallengeLoading.value = true
    showDownloadDialog.value = true
  } finally {
    startChallengeLoading.value = false
  }
}

// 初始化 IntersectionObserver
const initIntersectionObserver = () => {
  nextTick(() => {
    const scrollWrapper = document.querySelector('.scroll-wrapper')
    const startChallengeElement = document.querySelector('.start-challenge')

    if (!scrollWrapper || !startChallengeElement) return

    const options = {
      root: scrollWrapper,
      rootMargin: '0px',
      threshold: 0.01
    }

    const callback = entries => {
      entries.forEach(entry => {
        showFixedDownload.value = !entry.isIntersecting
      })
    }

    observer = new IntersectionObserver(callback, options)
    observer.observe(startChallengeElement)
  })
}
</script>

<style lang="scss">
// 全局样式，不使用 scoped
.info-dialog-content-container {
  .action-buttons {
    .cancel-btn {
      height: 40px;
      background: transparent;
      color: #111;
      font-size: 11px !important;
      border-radius: 20px;
      border: 0.5px solid #bbb;
    }

    .confirm-btn {
      height: 40px;
      font-size: 12px !important;
      border-radius: 20px;
    }
  }
}
</style>

<style lang="scss" scoped>
.home-main {
  position: relative;
  width: 100vw;
  height: 100%;

  // background: linear-gradient(180deg, $bg-dark-0 0%, $bg-dark-1 100%);
  background: $bg-dark-1;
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

    &::-webkit-scrollbar {
      display: none;
    }
  }

  .scroll-content {
    min-height: 100%;
    padding-bottom: 25px;
    overscroll-behavior: none;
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

.download-dialog-content {
  padding: 16px;
  color: $text-black-2;
  font-size: 15px;
  text-align: center;
  line-height: 1.5;
}

.fixed-download {
  position: fixed;
  right: 0;
  bottom: 0;
  z-index: 100;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding: 5px 8px;
  background: $primary-color;

  // border-radius: 12px 0 0 12px;
  box-shadow: 0 2px 8px rgb(0 0 0 / 15%);
  cursor: pointer;
  transition: opacity 0.3s ease-in-out;

  &:active {
    opacity: 0.9;
  }

  .download-icon {
    width: 22px;
    height: 22px;
    margin-bottom: 4px;
    text-align: center;

    .icon {
      width: 100%;
      height: 100%;
      filter: brightness(0) invert(1);
    }
  }

  .download-text {
    color: #fff;
    font-size: 12px;
    line-height: 12px;
    text-align: center;
    white-space: nowrap;
  }
}

// 添加渐入渐出过渡效果
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease-in-out;
}

.fade-enter-from,
.fade-leave-to {
  // opacity: 0;
  transform: translateY(100%);
}

.fade-enter-to,
.fade-leave-from {
  // opacity: 1;
  transform: translateY(0);
}
</style>
