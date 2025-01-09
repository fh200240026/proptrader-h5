import Cookies from 'js-cookie'
import { ROUTES } from '@/constants/routes'
import { TEXTS } from '@/constants/texts'
import { showToast } from 'vant'

// 处理身份验证
export function setupAuthGuard(router) {
  router.beforeEach((to, from, next) => {
    const token = Cookies.get('VEBSON_TOKEN')
    const whiteList = [ROUTES.LOGIN, ROUTES.REGISTER, ROUTES.FORGOT_PASSWORD]

    // 如果访问的是白名单页面，直接放行
    if (whiteList.includes(to.name)) {
      // 如果已登录且要访问登录页，重定向到首页
      if (token && to.name === ROUTES.LOGIN) {
        next({ name: ROUTES.HOME })
        return
      }
      next()
      return
    }

    // 其他页面需要验证token
    if (!token) {
      showToast(TEXTS.ERRORS.AUTH.FAILED)
      // 未登录，重定向到登录页
      next({ name: ROUTES.LOGIN })
      return
    }

    next()
  })
}
