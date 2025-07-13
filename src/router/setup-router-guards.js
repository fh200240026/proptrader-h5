import { setupPrefetchGuard } from './helpers/prefetch'
import { setupKeepAliveControlGuard } from './helpers/keep-alive-control'
import { setupLoadingGuard } from './helpers/loading-guard'
import { setupOfflineGuard } from './helpers/offline-guard'
import { setupAuthGuard } from './helpers/auth-guard'
import { setupErrorHandler } from './helpers/error-handler'
import { setupThemeColorGuard } from './helpers/update-theme-color'
import { setupRedirectGuard } from './helpers/redirect-guard'
import { setupClearStorageGuard } from './helpers/clear-storage-guard'
import { setupScrollGuard } from './helpers/scroll-guard'

/**
 * 设置所有路由守卫
 * @param {import('vue-router').Router} router - Vue Router实例
 */
export function setupRouterGuards(router) {
  // 设置重定向守卫 (最先执行)
  setupRedirectGuard(router)

  // 设置滚动守卫 (在重定向之后立即执行)
  setupScrollGuard(router)

  // 设置加载状态守卫
  setupLoadingGuard(router)

  // 设置离线状态守卫
  setupOfflineGuard(router)

  // 设置身份验证守卫
  setupAuthGuard(router)

  // 设置预加载守卫
  // setupPrefetchGuard(router, router.options.routes)

  // 设置keep-alive控制守卫
  setupKeepAliveControlGuard(router)

  // 设置theme-color守卫
  setupThemeColorGuard(router)

  // 设置清除存储守卫
  setupClearStorageGuard(router)

  // 设置错误处理器 (最后执行)
  setupErrorHandler(router)
}
