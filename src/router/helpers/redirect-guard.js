import Cookies from 'js-cookie'
import { ROUTES } from '@/constants/routes'

/**
 * 设置重定向守卫
 * @param {import('vue-router').Router} router - Vue Router实例
 */
export function setupRedirectGuard(router) {
  router.beforeEach((to, from, next) => {
    // 处理根路由的重定向
    if (to.path === '/') {
      // 判断当前是否在广告页面
      const isAdPage = window.location.pathname.startsWith('/ad')
      console.log('window.location.pathname:1111 ', window.location.pathname)
      if (isAdPage) {
        // 检查是否包含pwa路径
        if (window.location.pathname.includes('/pwa')) {
          next({ name: ROUTES.AD_PWA })
        } else {
          next({ name: ROUTES.AD })
        }
        return
      }

      // 判断当前是否在隐私政策页面
      const isPrivacyPolicyPage = window.location.pathname.startsWith('/privacy-policy')
      if (isPrivacyPolicyPage) {
        next({ name: ROUTES.PRIVACY_POLICY })
        return
      }

      // 主页面的重定向逻辑
      const token = Cookies.get('VEBSON_PROP_TRADER_TOKEN')
      next(token ? { name: ROUTES.HOME } : { name: ROUTES.LOGIN })
      return
    }

    next()
  })
}
