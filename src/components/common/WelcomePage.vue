<template>
  <div v-if="isVisible" id="welcome" class="welcome">
    <div class="welcome-container">
      <img :src="welcomeBg" class="welcome-image" />
      <div id="timer" class="timer">{{ time }}s</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'
import { getDeviceId } from '@/utils/device'
import welcomeBg from '@/assets/images/welcome/welcome-page@2x.jpg'
import { useThemeColor } from '@/composables/useThemeColor'

const isVisible = ref(true)
const time = ref(2)
let timer = null
const { setThemeColor, restorePreviousThemeColor, setWelcomePageActive } = useThemeColor()
const WELCOME_THEME_COLOR = '#070d34'

// 检查是否展示欢迎页
const checkIsShowWelcome = () => {
  const language_switching = sessionStorage.getItem('language_switching')
  if (language_switching === 'true') {
    return false
  }
  return true
}

// 埋点记录
const recordBurialPoint = async () => {
  try {
    // 添加通用参数
    const commonParams = {
      deviceId: await getDeviceId(),
      proChannelCode: localStorage.getItem('uni-pro-channel-code') || 'prop',
      deviceType: localStorage.getItem('is-uni') === 'true' ? 1 : 0, // 根据 isApp 判断设备类型: 1-安卓 0-h5
      pointType: BURIAL_POINT_TYPE.PV_START_PAGE,
      type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.PV_START_PAGE]
    }
    fetch((import.meta.env.VITE_API_BASE_URL || '/api') + 'pro/saveProBurialPointLog', {
      method: 'POST',
      body: JSON.stringify(commonParams),
      headers: {
        'content-type': 'application/json'
      }
    })
  } catch (error) {
    console.error('Failed to record burial point:', error)
  }
}

// 初始化定时器
const initTimer = () => {
  if (!checkIsShowWelcome()) {
    isVisible.value = false
    return
  }

  // 记录埋点
  recordBurialPoint()

  timer = setInterval(() => {
    if (time.value > 0) {
      time.value -= 1
      setThemeColor(WELCOME_THEME_COLOR)
    }

    // 检查DOM是否已加载
    const appDom = document.getElementById('app')
    if ((appDom?.innerHTML && time.value <= 0) || time.value <= 0) {
      // isVisible.value = false
      // 设置欢迎页状态为非激活
      setWelcomePageActive(false)
      // 恢复之前的状态栏颜色
      restorePreviousThemeColor()
      clearInterval(timer)
    }
  }, 1000)
}

onMounted(() => {
  // 设置欢迎页状态为激活
  setWelcomePageActive(true)
  // 设置主题颜色为欢迎页颜色，并保存上一个颜色
  setThemeColor(WELCOME_THEME_COLOR, true)
  initTimer()
})

onBeforeUnmount(() => {
  // 确保欢迎页状态为非激活
  setWelcomePageActive(false)
  if (timer) {
    clearInterval(timer)
  }
})
</script>

<style scoped>
.welcome {
  position: fixed;
  z-index: 99999;
  height: 100%;
  inset: 0;
  box-sizing: border-box;
  padding-top: calc(env(safe-area-inset-top));
  padding-top: calc(constant(safe-area-inset-top));
  padding-bottom: calc(env(safe-area-inset-bottom));
  padding-bottom: calc(constant(safe-area-inset-bottom));
  background-color: #0d103e;
  overflow: hidden;
}

.welcome-container {
  position: absolute;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.welcome-image {
  position: absolute;
  left: 50%;
  width: auto;
  height: 100%;
  transform: translateX(-50%);
  min-width: 100%;
  object-fit: cover;
  object-position: center center;
}

.timer {
  position: absolute;
  top: 10px;
  right: 20px;
  z-index: 1;
  color: #fff;
  font-size: 20px;
  line-height: 1;
}
</style>
