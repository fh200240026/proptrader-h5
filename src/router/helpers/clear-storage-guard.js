import { ROUTES } from '@/constants/routes'
import { AD_DIALOG_STORAGE_KEYS } from '@/constants/enums'

/**
 * 设置清除存储的路由守卫
 * @param {import('vue-router').Router} router - Vue Router实例
 */
export function setupClearStorageGuard(router) {
  router.beforeEach((to, from, next) => {
    // 如果跳转到登录页面，清除广告弹窗的会话存储
    if (to.name === ROUTES.LOGIN) {
      Object.values(AD_DIALOG_STORAGE_KEYS).forEach(key => {
        sessionStorage.removeItem(key)
      })
    }
    next()
  })
}
