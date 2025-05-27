<template>
  <router-view v-slot="{ Component }">
    <keep-alive :include="keepAliveComponents">
      <component :is="Component" />
    </keep-alive>
  </router-view>
  <instant-popup-dialog />
  <auth-dialog />
</template>

<script setup name="App">
import { usePreventZoom } from '@composables/usePreventZoom'
import { computed } from 'vue'
import { keepAliveViewsManager } from '@/composables/useKeepAliveViews'
import { initNetworkStatusMonitor } from '@/composables/useNetworkStatus'
import { useAppsFlyerStore } from '@/stores/appsFlyer'
import { useGuideStore } from '@/stores/guide'
import { useVersionPolling } from '@/composables/useVersionPolling'
import InstantPopupDialog from '@/components/common/AdDialog/InstantPopupDialog.vue'
import AuthDialog from '@/components/common/AuthDialog.vue'

// 使用移动端缩放预防
usePreventZoom()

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
#app {
  width: 100%;
  height: 100%;
  background-color: #fff;
}
</style>
