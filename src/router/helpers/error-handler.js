import { showToast } from 'vant'
import { TEXTS } from '@/constants/texts'
import { hideRouteLoading } from '@/composables/useRouteLoadingState'

// 设置路由错误处理器
export function setupErrorHandler(router) {
  router.onError(error => {
    console.error('Router error:', error)
    hideRouteLoading()

    // 处理组件加载失败
    if (error.message.includes('Failed to fetch dynamically imported module')) {
      showToast(TEXTS.NETWORK.MESSAGE.CHUNK_LOAD_FAILED)
    }
  })
}
