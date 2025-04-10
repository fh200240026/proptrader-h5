<template>
  <div
    v-if="isVisible"
    id="welcome"
    style="
      position: fixed;
      inset: 0;
      z-index: 99999;
      box-sizing: border-box;
      padding-top: calc(env(safe-area-inset-top));
      padding-top: calc(constant(safe-area-inset-top));
      padding-bottom: calc(env(safe-area-inset-bottom));
      padding-bottom: calc(constant(safe-area-inset-bottom));
      background-color: #214090;
    "
  >
    <div
      style="
        height: 100%;
        background-image: url('/start/start-page.png');
        background-size: cover;
        background-position: center;
      "
    >
      <div
        id="timer"
        style="
          position: absolute;
          top: 10px;
          right: 20px;
          color: #fff;
          font-size: 20px;
          line-height: 1;
        "
      >
        {{ time }}s
      </div>
      <div
        style="
          position: absolute;
          top: 12vw;
          left: 6.4vw;
          width: 70%;
          color: #fff;
          font-size: 32px;
          font-weight: bold;
          line-height: 1.25;
        "
      >
        I'm Hurrair,
        <div>I am with Vebson Prop Trader</div>
        <div style="padding-top: 10px">
          <img style="height: 10.7vw" src="/start/start-page-tui.png" alt="" />
        </div>
      </div>
      <div
        style="
          position: absolute;
          bottom: 5.23vh;
          left: 0;
          display: flex;
          justify-content: space-between;
          width: 100%;
          padding: 0 6.4vw;
          box-sizing: border-box;
        "
      >
        <div>
          <img
            style="width: 16px; height: 16px; object-fit: contain; margin-bottom: 5px"
            src="/start/start-icon1.png"
            alt=""
          />
          <div style="color: #15feff; font-size: 15px; font-weight: 600; line-height: 20px">
            $4,105,712
          </div>
          <div style="color: #fff; font-size: 12px; opacity: 0.7">Cumulative Revenue</div>
        </div>
        <div>
          <img
            style="width: 16px; height: 16px; object-fit: contain; margin-bottom: 5px"
            src="/start/start-icon2.png"
            alt=""
          />
          <div style="color: #15feff; font-size: 15px; font-weight: 600; line-height: 20px">
            $38,426
          </div>
          <div style="color: #fff; font-size: 12px; opacity: 0.7">Top-Earning Trader</div>
        </div>
        <div>
          <img
            style="width: 16px; height: 16px; object-fit: contain; margin-bottom: 5px"
            src="/start/start-icon3.png"
            alt=""
          />
          <div style="color: #15feff; font-size: 15px; font-weight: 600; line-height: 20px">
            100,000+
          </div>
          <div style="color: #fff; font-size: 12px; opacity: 0.7">Vebson Users</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'
import { getDeviceId } from '@/utils/device'

const isVisible = ref(true)
const time = ref(2)
let timer = null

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
    }

    // 检查DOM是否已加载
    const appDom = document.getElementById('app')
    if ((appDom?.innerHTML && time.value <= 0) || time.value <= 0) {
      isVisible.value = false
      clearInterval(timer)
    }
  }, 1000)
}

onMounted(() => {
  initTimer()
})

onBeforeUnmount(() => {
  if (timer) {
    clearInterval(timer)
  }
})
</script>
