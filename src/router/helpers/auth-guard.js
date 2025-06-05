import Cookies from 'js-cookie'
import { ROUTES } from '@/constants/routes'
import { t } from '@/plugins/i18n'
import { showToast } from 'vant'
import { AUTH_WHITE_LIST } from '@/config/white-list'
import { detectDeviceType } from '@/composables/useDeviceType'
const isPC = detectDeviceType()

// 处理身份验证
export function setupAuthGuard(router) {
  router.beforeEach((to, from, next) => {
    const token = Cookies.get('VEBSON_PROP_TRADER_TOKEN')

    // 如果访问的是白名单页面，直接放行
    if (AUTH_WHITE_LIST.includes(to.name)) {
      // 如果已登录且要访问登录页，重定向到首页
      if (token && to.name === ROUTES.LOGIN) {
        next({ name: isPC ? ROUTES.PC.HOME : ROUTES.HOME })
        return
      }
      next()
      return
    }

    // 其他页面需要验证token
    if (!token) {
      showToast(t('ERRORS.AUTH.FAILED'))
      // 未登录，重定向到登录页
      next({ name: ROUTES.LOGIN })
      return
    }

    next()
  })
}
