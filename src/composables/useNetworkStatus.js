import { ref } from 'vue'

const isOffline = ref(false)
const hasNetworkError = ref(false)

// 更新网络状态
export function updateNetworkStatus() {
  isOffline.value = !navigator.onLine
}

// 设置网络错误状态
export function setNetworkError(hasError) {
  hasNetworkError.value = hasError
}

// 检查是否可以执行网络请求
export function canMakeRequest() {
  return navigator.onLine && !hasNetworkError.value
}

// 获取当前网络状态
export function getNetworkStatus() {
  return {
    isOffline: isOffline.value,
    hasNetworkError: hasNetworkError.value
  }
}

// 初始化网络状态监听
export function initNetworkStatusMonitor() {
  // 初始化状态
  updateNetworkStatus()

  // 添加事件监听
  window.addEventListener('online', () => {
    updateNetworkStatus()
    setNetworkError(false)
  })

  window.addEventListener('offline', () => {
    updateNetworkStatus()
    setNetworkError(true)
  })
}

export default {
  isOffline,
  hasNetworkError,
  updateNetworkStatus,
  setNetworkError,
  canMakeRequest,
  getNetworkStatus,
  initNetworkStatusMonitor
}
