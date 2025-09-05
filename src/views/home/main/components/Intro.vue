<template>
  <div
    class="intro-container"
    :class="{ 'has-ticker-bar': hasBanners, 'has-top-ticker': showTopTickerBar }"
  >
    <!-- 主要内容区域 -->
    <div class="intro-content">
      <div class="title-section">
        <div class="main-title">We Fund & You Trade</div>
        <div class="sub-title">
          <span></span>Trade With Our Money<br />
          <span>Change Your Life</span>
        </div>
      </div>

      <!-- 未登录状态：显示登录按钮 -->
      <div v-if="!isLoggedIn" class="login-section">
        <button class="login-btn" @click="handleLogin">Free Challenge</button>
      </div>
      <!-- 未登录状态：显示登录按钮 -->
      <div v-else class="login-section">
        <button class="login-btn buy-btn" @click="handleChallenge(2000)">Buy Challenge</button>
        <button v-if="showFree" class="login-btn buy-btn free-btn" @click="handleChallenge(1000)">
          Free Challenge
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Cookies from 'js-cookie'
import { ROUTES } from '@/constants/routes'
import { detectDeviceType } from '@/composables/useDeviceType'
import { useEventListStore } from '@/stores/event-list'
import { useTopTickerBar } from '@/composables/useTopTickerBar'
const router = useRouter()
const eventListStore = useEventListStore()
import { useHomeNewStore } from '@/stores/home-new'
import { storeToRefs } from 'pinia'

const homeNewStore = useHomeNewStore()
const homeData = computed(() => {
  checkLoginStatus()
  return homeNewStore.homeData
})

// 顶部公告条状态
const { showTopTickerBar } = useTopTickerBar()

// 响应式状态
const isLoggedIn = ref(false)

// 判断是否有活动横幅数据
const hasBanners = computed(() => {
  const list = eventListStore.eventList || []
  return list.filter(item => (item.bannerContent || '').trim().length > 0).length > 0
})

// 是否展示free
const showFree = computed(() => {
  return homeData.banners?.some(item => item.id === '1928326217374760961')
})

// 检查登录状态
const checkLoginStatus = () => {
  const token = Cookies.get('VEBSON_PROP_TRADER_TOKEN')
  isLoggedIn.value = !!token
}

// 处理登录点击
const handleLogin = () => {
  const isPCDevice = detectDeviceType()

  if (isPCDevice) {
    // PC端直接跳转到登录页
    router.push({
      name: ROUTES.LOGIN
    })
  } else {
    // 移动端跳转到登录页
    router.push({
      name: ROUTES.LOGIN
    })
  }
}

const handleChallenge = balance => {
  router.push({
    name: ROUTES.ADD_CHALLENGE,
    query: {
      balance
    }
  })
}

// 组件挂载时检查登录状态
onMounted(() => {
  checkLoginStatus()
})

defineOptions({
  name: 'Intro'
})
</script>

<style lang="scss" scoped>
.intro-container {
  position: relative;
  width: 100%;
  padding: 40px 30px 0; // 默认padding

  // background: linear-gradient(180deg, rgb(255 255 255 / 0%) 0%, rgb(59 118 236 / 21%) 100%);

  background: #020b1d;
  color: white;
  font-family: 'Poppins !important';
  text-align: center;
  min-height: 180px;
  overflow: hidden;

  *:not(.van-icon, .van-icon *) {
    font-family: Poppins !important;
  }

  //   &::before {
  //     position: absolute;
  //     inset: 0;
  //     content: '';
  //     background: radial-gradient(circle at 30% 30%, rgb(64 224 208 / 15%) 0%, transparent 50%),
  //       radial-gradient(circle at 70% 70%, rgb(138 43 226 / 10%) 0%, transparent 50%);
  //     pointer-events: none;
  //   }

  &::before {
    position: absolute;
    top: -40px;
    left: 50%;
    transform: translateX(-50%);
    content: '';
    width: 375px;
    height: 225px;
    background-image: url('@/assets/images/home/intro/home-intro-mask.png');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    pointer-events: none;
  }

  &::after {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    content: '';
    width: 259px;
    height: 89px;
    background-image: url('@/assets/images/home/intro/home-intro-background-picture.png');
    background-size: contain;
    background-position: center;
    background-repeat: no-repeat;
    pointer-events: none;
  }
}

.intro-content {
  position: relative;
  z-index: 1;
  max-width: 400px;
  margin: 0 auto;
}

.title-section {
  margin: 20px 0;
}

.main-title {
  margin: 0 0 12px;
  /* stylelint-disable property-no-vendor-prefix */
  background: linear-gradient(135deg, #40e0d0 0%, #8a2be2 100%);
  /* stylelint-enable property-no-vendor-prefix */
  background: linear-gradient(90deg, #86aeff 0.22%, #e8e4ff 44.02%, #fff 107.17%);
  font-size: 28px;
  font-weight: 700;
  text-align: center;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.sub-title {
  margin: 0 0 8px;
  color: #f4f4f4;
  font-size: 16px;
  font-weight: 400;
  text-align: center;
  font-style: normal;
  line-height: 120%; /* 19.2px */
}

.login-section {
  margin-bottom: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
}

.login-btn {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 160px;
  height: 42px;
  margin: 0 auto;
  padding: 7px 16px;
  background: $primary-color;
  color: white;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  border: none;
  border-radius: 8px;
  gap: 10px;
  flex-shrink: 0;
  font-style: normal;
  line-height: normal;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(0.95);
    opacity: 0.9;
  }

  &.buy-btn {
    padding: 7px 8px;
    font-size: 12px;
  }

  &.free-btn {
    background-color: $bg-dark-14;
    border: 1px solid #fff;
  }
}

// 当有TopTickerBar时调整padding
.intro-container.has-ticker-bar {
  padding: 72px 30px 0; // 40px 原始padding + 32px TopTickerBar高度
}

// 当有顶部公告条时调整padding
.intro-container.has-top-ticker {
  padding-top: 82px; // 40px 原始padding + 42px 顶部公告条高度
}

// 同时有顶部公告条和TopTickerBar时的padding
.intro-container.has-top-ticker.has-ticker-bar {
  // padding-top: 114px; // 40px 原始padding + 42px 顶部公告条高度 + 32px TopTickerBar高度
}

// 响应式调整以适配TopTickerBar的高度变化
@media (width <= 376px) {
  .intro-container.has-ticker-bar {
    padding: 70px 30px 0; // 40px 原始padding + 30px TopTickerBar高度(376px屏幕下)
  }

  .intro-container.has-top-ticker.has-ticker-bar {
    // padding-top: 114px; // 40px 原始padding + 42px 顶部公告条高度 + 30px TopTickerBar高度(376px屏幕下)
  }
}
</style>
