import Cookies from 'js-cookie'
import { ROUTES } from '@/constants/routes'
import { PROP_IS_FIRST } from '@/constants/enums'

/**
 * 设置重定向守卫
 * @param {import('vue-router').Router} router - Vue Router实例
 */
export function setupRedirectGuard(router) {
  router.beforeEach((to, from, next) => {
    // 判断当前是否在广告页面
    const isAdPage = to.path.startsWith('/ad')
    const isUrlInAdPage = window.location.pathname.startsWith('/ad')
    const isFirstEnter = localStorage.getItem(PROP_IS_FIRST)
    // 处理根路由的重定向
    if (to.path === '/') {
      // 判断当前是否在隐私政策页面
      const isPrivacyPolicyPage = window.location.pathname.startsWith('/privacy-policy')
      if (isPrivacyPolicyPage) {
        next({ name: ROUTES.PRIVACY_POLICY })
        return
      }

      if (isUrlInAdPage) {
        // 判断是否第一次进入系统
        if (isFirstEnter === 'false') {
          next({ name: ROUTES.HOME })
          localStorage.setItem('IS_IN_AD_PAGE', 'false')
          return
        } else {
          localStorage.setItem('IS_IN_AD_PAGE', 'true')
          // 根据路径决定重定向到哪个广告页面
          if (window.location.pathname.includes('/pwa')) {
            next({ name: ROUTES.AD_PWA })
            return
          } else {
            next({ name: ROUTES.AD })
            return
          }
        }
      }

      // }
      // 主页面的重定向逻辑
      const token = Cookies.get('VEBSON_PROP_TRADER_TOKEN')
      next(token ? { name: ROUTES.HOME } : { name: ROUTES.LOGIN })
      return
    }

    next()
  })
}
