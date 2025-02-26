import { showToast } from 'vant'
import { ROUTES } from '@/constants/routes'
import { t } from '@/plugins/i18n'
import { showRouteLoading, hideRouteLoading } from '@/composables/useRouteLoadingState'
import { OFFLINE_BLACKLIST } from './network-listener'

// 处理离线状态的路由导航
export function setupOfflineGuard(router) {
  router.beforeEach((to, from, next) => {
    // 检查网络状态
    if (!navigator.onLine) {
      hideRouteLoading()

      // 如果目标路由在黑名单中，禁止访问
      if (OFFLINE_BLACKLIST.includes(to.name)) {
        showToast(t('NETWORK.MESSAGE.OPERATION_FAILED'))
        next(false)
        return
      }

      // 其他路由允许访问，但显示离线提示
      showToast(t('NETWORK.MESSAGE.OFFLINE_LIMITED'))
      next()
      return
    }

    next()
  })
}
