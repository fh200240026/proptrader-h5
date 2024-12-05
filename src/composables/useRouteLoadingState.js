import { ref } from 'vue'
import { showLoadingToast, closeToast } from 'vant'
import { TEXTS } from '@/constants/texts'

const isRouteLoading = ref(false)
let loadingTimer = null
let loadingToast = null
let showLoadingTimer = null

// 显示加载提示
export function showRouteLoading() {
  if (loadingTimer) clearTimeout(loadingTimer)
  if (showLoadingTimer) clearTimeout(showLoadingTimer)

  isRouteLoading.value = true

  // 延迟2秒显示loading提示
  showLoadingTimer = setTimeout(() => {
    if (isRouteLoading.value) {
      loadingToast = showLoadingToast({
        message: TEXTS.NETWORK.MESSAGE.SLOW,
        duration: 0,
        forbidClick: true
      })

      // 设置超时处理
      loadingTimer = setTimeout(() => {
        hideRouteLoading()
        showLoadingToast({
          message: TEXTS.NETWORK.MESSAGE.TIMEOUT,
          duration: 2000
        })
      }, 5000) // 5秒超时
    }
  }, 2000)
}

// 隐藏加载提示
export function hideRouteLoading() {
  if (loadingTimer) {
    clearTimeout(loadingTimer)
    loadingTimer = null
  }

  if (showLoadingTimer) {
    clearTimeout(showLoadingTimer)
    showLoadingTimer = null
  }

  if (loadingToast) {
    closeToast()
    loadingToast = null
  }

  isRouteLoading.value = false
}

// 获取当前加载状态
export function getRouteLoadingState() {
  return isRouteLoading.value
}

export default {
  isRouteLoading,
  showRouteLoading,
  hideRouteLoading,
  getRouteLoadingState
}
