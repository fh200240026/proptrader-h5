<template>
  <div id="app-container" :class="{ 'pc-device': isPCDevice }">
    <router-view v-slot="{ Component }">
      <keep-alive :include="keepAliveComponents">
        <component :is="Component" />
      </keep-alive>
    </router-view>
    <!-- 全局顶部公告条：按路由与设备类型控制显示 -->
    <component v-if="showTopTickerBar" :is="isPCDevice ? PCTopTickerBar : MobileTopTickerBar" />
    <instant-popup-dialog />
    <auth-dialog />
    <chat-tool v-if="isPCDevice" />
  </div>
</template>

<script setup name="App">
import { usePreventZoom } from '@composables/usePreventZoom'
import { computed, ref, onMounted } from 'vue'
import { keepAliveViewsManager } from '@/composables/useKeepAliveViews'
import { initNetworkStatusMonitor } from '@/composables/useNetworkStatus'
import { useAppsFlyerStore } from '@/stores/appsFlyer'
import { useGuideStore } from '@/stores/guide'
import { useVersionPolling } from '@/composables/useVersionPolling'
import { detectDeviceType } from '@/composables/useDeviceType'
import { useDynamicRem } from '@/composables/useDynamicRem'
import InstantPopupDialog from '@/components/common/AdDialog/InstantPopupDialog.vue'
import AuthDialog from '@/components/common/AuthDialog.vue'
import ChatTool from '@/components_px/chat/Tool.vue'
// 顶部公告条（PC与移动端版本）
import PCTopTickerBar from '@/pc/views/home/main/components/TopTickerBar.vue'
import MobileTopTickerBar from '@/views/home/main/components/TopTickerBar.vue'
import { useRoute } from 'vue-router'
import { isTopTickerBarAllowedRoute } from '@/constants/top-ticker-bar'

// 检测设备类型
const isPCDevice = ref(detectDeviceType())
const route = useRoute()

// 是否展示顶部公告条
const showTopTickerBar = computed(() => isTopTickerBarAllowedRoute(route.name, isPCDevice.value))

// 初始化动态rem缩放（只自动处理大于1920px的屏幕,1920px以下使用css媒体查询）
useDynamicRem()

onMounted(() => {
  // 添加设备类型标记到body元素，方便全局样式定制
  if (isPCDevice.value) {
    document.body.classList.add('pc-device')
    // PC设备不需要使用缩放预防
  } else {
    document.body.classList.add('mobile-device')
    // 移动端才使用缩放预防
    usePreventZoom()
  }
})

// 初始化网络状态监听器
initNetworkStatusMonitor()

// 计算需要keep-alive的组件列表
const keepAliveComponents = computed(() => {
  return keepAliveViewsManager.views.value
})

// 初始化app进入逻辑（保护app埋点）
const { initApp } = useAppsFlyerStore()
initApp()

// 初始化判断是否进入引导页
const { init } = useGuideStore()
init()

// 初始化版本更新检测
const { initializeVersionPolling } = useVersionPolling()
// 等待iframe加载完成后再初始化版本更新检测
setTimeout(() => {
  initializeVersionPolling()
}, 2000)
</script>

<style lang="scss">
#app-container {
  width: 100%;
  height: 100%;
  background-color: #000;

  &.pc-device {
    position: relative;
    margin: 0 auto;

    // max-width: 1920px;
  }
}
</style>
