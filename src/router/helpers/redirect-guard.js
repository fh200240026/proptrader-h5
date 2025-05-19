import Cookies from 'js-cookie'
import { ROUTES } from '@/constants/routes'

/**
 * 检测当前设备是否为PC端
 * @returns {boolean} 是否为PC端设备
 */
function isPCDevice() {
  // 通过用户代理检测设备类型
  const userAgent = navigator.userAgent.toLowerCase()
  const mobile = /iphone|ipad|ipod|android|blackberry|mini|windows\sce|palm/i.test(userAgent)
  return !mobile
}

/**
 * 处理PC端的重定向逻辑
 * @param {Object} to - 目标路由
 * @param {Function} next - 路由控制函数
 * @returns {boolean} 是否已处理重定向
 */
function handlePCRedirect(to, next) {
  // 获取当前完整URL
  const currentUrl = window.location.href

  // PC端通用重定向目标
  const targetBaseUrl = 'https://client.vebson.com'

  // 提取URL参数
  const inviteCode = currentUrl.includes('inviteCode=')
    ? currentUrl.split('inviteCode=')[1]?.split('&')[0]?.split('#')[0]
    : null

  const channelCode = currentUrl.includes('channelCode=')
    ? currentUrl.split('channelCode=')[1]?.split('&')[0]?.split('#')[0]
    : null

  // 获取cookie中的token（如果存在）
  const token = Cookies.get('VEBSON_PROP_TRADER_TOKEN')

  // 构建重定向URL
  let redirectUrl = targetBaseUrl

  // 判断URL模式并构建相应的重定向URL
  if (to.path === '/' && !inviteCode && !channelCode) {
    // 情况1: 基本访问
    redirectUrl = `${targetBaseUrl}/propTrader/home`
    // 如果有token，附加到URL
    if (token) {
      redirectUrl += `?token=${token}`
    }
  } else if (to.name === ROUTES.LOGIN && inviteCode) {
    // 情况2: 带邀请码的登录页
    redirectUrl = `${targetBaseUrl}/user/login?redirect=%2FpropTrader%2Fhome&inviteCode=${inviteCode}`
    // 登录页面不需要附加token
  } else if (channelCode && !inviteCode) {
    // 情况3: 带渠道码
    redirectUrl = `${targetBaseUrl}/propTrader/home?channelCode=${channelCode}`
    // 如果有token，附加到URL
    if (token) {
      redirectUrl += `&token=${token}`
    }
  } else if (channelCode && inviteCode) {
    // 情况4: 同时带渠道码和邀请码
    redirectUrl = `${targetBaseUrl}/propTrader/home?channelCode=${channelCode}&inviteCode=${inviteCode}`
    // 如果有token，附加到URL
    if (token) {
      redirectUrl += `&token=${token}`
    }
  } else {
    // 未匹配特定模式，不进行重定向
    return false
  }

  // 执行重定向
  window.location.href = redirectUrl
  return true
}

/**
 * 设置重定向守卫
 * @param {import('vue-router').Router} router - Vue Router实例
 */
export function setupRedirectGuard(router) {
  router.beforeEach((to, from, next) => {
    // 检查是否为PC设备，如果是则执行PC专用重定向逻辑
    // if (isPCDevice()) {
    //   const isRedirected = handlePCRedirect(to, next)
    //   if (isRedirected) return
    // }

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
      // next(
      //   token
      //     ? { name: ROUTES.HOME, query: { channelCode } }
      //     : { name: ROUTES.LOGIN, query: { channelCode } }
      // )
      // 是否登录都前往主页
      next({ name: ROUTES.HOME, query: { channelCode } })
      return
    }

    next()
  })
}
