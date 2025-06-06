import Cookies from 'js-cookie'
import { showToast } from 'vant'
import { ROUTES } from '@/constants/routes'
import { t } from '@/plugins/i18n'
import { showRouteLoading, hideRouteLoading } from '@/composables/useRouteLoadingState'
import { OFFLINE_WHITELIST } from './network-listener'
import { detectDeviceType } from '@/composables/useDeviceType'
const isPC = detectDeviceType()

// 处理离线状态的路由导航
export function handleOfflineNavigation(to, from, next) {
  hideRouteLoading()

  // 如果目标路由在离线白名单中，允许访问
  if (OFFLINE_WHITELIST.includes(to.name)) {
    showToast(t('NETWORK.MESSAGE.OFFLINE_LIMITED'))
    next()
    return true
  }

  // 如果不在白名单中，且当前页面也不在白名单中，跳转到首页
  if (!OFFLINE_WHITELIST.includes(from.name)) {
    showToast(t('NETWORK.MESSAGE.REDIRECT_HOME'))
    next({ name: isPC ? ROUTES.PC.HOME : ROUTES.HOME })
    return true
  }

  // 如果当前页面在白名单中，则留在当前页面
  showToast(t('NETWORK.MESSAGE.OPERATION_FAILED'))
  next(false)
  return true
}

// 处理身份验证
export function handleAuthentication(to, next) {
  const token = Cookies.get('VEBSON_PROP_TRADER_TOKEN')
  const whiteList = [ROUTES.LOGIN, ROUTES.REGISTER, ROUTES.FORGOT_PASSWORD]

  // 如果访问的是白名单页面，直接放行
  if (whiteList.includes(to.name)) {
    // 如果已登录且要访问登录页，重定向到首页
    if (token && to.name === ROUTES.LOGIN) {
      next({ name: isPC ? ROUTES.PC.HOME : ROUTES.HOME })
    } else {
      next()
    }
    return true
  }

  // 其他页面需要验证token
  if (!token) {
    // 未登录，重定向到登录页
    next({ name: ROUTES.LOGIN })
  } else {
    next()
  }
  return true
}

// 处理路由错误
export function handleRouteError(error) {
  console.error('Router error:', error)
  hideRouteLoading()

  // 处理组件加载失败
  if (error.message.includes('Failed to fetch dynamically imported module')) {
    showToast(t('NETWORK.MESSAGE.CHUNK_LOAD_FAILED'))
  }
}

// 设置路由守卫
export function setupRouteGuards(router) {
  // 全局前置守卫
  router.beforeEach((to, from, next) => {
    // 显示加载状态
    showRouteLoading()

    // 检查网络状态
    if (!navigator.onLine) {
      return handleOfflineNavigation(to, from, next)
    }

    // 处理身份验证
    return handleAuthentication(to, next)
  })

  // 全局后置钩子
  router.afterEach(() => {
    // 隐藏加载状态
    hideRouteLoading()
  })

  // 路由错误处理
  router.onError(handleRouteError)
}
