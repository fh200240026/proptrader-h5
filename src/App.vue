<template>
  <router-view v-slot="{ Component }">
    <keep-alive :include="keepAliveComponents">
      <component :is="Component" />
    </keep-alive>
  </router-view>
</template>

<script setup name="App">
import { usePreventZoom } from '@composables/usePreventZoom'
import { computed } from 'vue'
import { keepAliveViewsManager } from '@/composables/useKeepAliveViews'
import { initNetworkStatusMonitor } from '@/composables/useNetworkStatus'
import { useAppsFlyerStore } from '@/stores/appsFlyer'
import { useGuideStore } from '@/stores/guide'

// 使用移动端缩放预防
usePreventZoom()

// 初始化网络状态监听器
initNetworkStatusMonitor()

// 计算需要keep-alive的组件列表
const keepAliveComponents = computed(() => {
  return keepAliveViewsManager.views.value
})

// 初始化埋点
const { getAppsFlyerId } = useAppsFlyerStore()
getAppsFlyerId()

// 初始化判断是否进入引导页
const { init } = useGuideStore()
init()
</script>

<style>
#app {
  width: 100%;
  height: 100%;
}
</style>
