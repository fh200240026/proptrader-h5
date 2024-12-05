import { showRouteLoading, hideRouteLoading } from '@/composables/useRouteLoadingState'

// 设置加载状态守卫
export function setupLoadingGuard(router) {
  // 全局前置守卫 - 显示加载状态
  router.beforeEach((to, from, next) => {
    showRouteLoading()
    next()
  })

  // 全局后置钩子 - 隐藏加载状态
  router.afterEach(() => {
    hideRouteLoading()
  })
}
