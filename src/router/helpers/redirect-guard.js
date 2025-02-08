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
      // 判断当前是否在隐私政策页面
      const isPrivacyPolicyPage = window.location.pathname.startsWith('/privacy-policy')
      if (isPrivacyPolicyPage) {
        next({ name: ROUTES.PRIVACY_POLICY })
        return
      }

      // 主页面的重定向逻辑
      const token = Cookies.get('VEBSON_PROP_TRADER_TOKEN')
      const channelCode =
        window.location.href.split('channelCode=')[1]?.split?.('&')[0]?.split?.('#/')[0] || 'prop'
      console.log('channelCode: ', channelCode)
      next(
        token
          ? { name: ROUTES.HOME, query: { channelCode } }
          : { name: ROUTES.LOGIN, query: { channelCode } }
      )
      return
    }

    next()
  })
}
