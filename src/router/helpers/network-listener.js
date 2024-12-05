import { showToast } from 'vant'
import { TEXTS } from '@/constants/texts'
import { ROUTES } from '@/constants/routes'

// 定义离线状态下不可访问的路由黑名单
export const OFFLINE_BLACKLIST = [ROUTES.PAY_ORDER]

// 网络状态监听器
let networkListener = null

// 设置网络状态监听
export function setupNetworkListener(router) {
  if (networkListener) {
    window.removeEventListener('online', networkListener)
    window.removeEventListener('offline', networkListener)
  }

  networkListener = async () => {
    if (navigator.onLine) {
      showToast(TEXTS.NETWORK.MESSAGE.ONLINE)
      // 网络恢复时，可以执行一些数据刷新操作
      if (router.currentRoute.value) {
        const { matched } = router.currentRoute.value
        const needsRefresh = matched.some(record => record.meta.refreshOnReconnect)
        if (needsRefresh) {
          router.replace(router.currentRoute.value.fullPath)
        }
      }
    } else {
      showToast(TEXTS.NETWORK.MESSAGE.OFFLINE)
    }
  }

  window.addEventListener('online', networkListener)
  window.addEventListener('offline', networkListener)
}
