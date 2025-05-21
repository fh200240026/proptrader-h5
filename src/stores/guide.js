import { defineStore } from 'pinia'
import { ref } from 'vue'
import { PROP_IS_FIRST } from '@constants/enums'
import { useRouter } from 'vue-router'
import { ROUTES } from '@constants/routes'
import { _getUrlParamValue } from '@/utils'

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
 * 检查URL中是否包含特定参数
 * @param {string} paramName - 参数名
 * @param {string} paramValue - 参数值
 * @returns {boolean} 是否包含指定参数
 */
function hasUrlParam(paramName, paramValue) {
  const url = window.location.href
  const regex = new RegExp(`[?&]${paramName}=${paramValue}`, 'i')
  return regex.test(url)
}

export const useGuideStore = defineStore('guide', () => {
  const currentRouteFullPath = ref()
  const step = ref(0)

  const router = useRouter()
  const isFirstEnter = !localStorage.getItem(PROP_IS_FIRST)
  const isPC = isPCDevice()
  const isFromClient = hasUrlParam('redirectFrom', 'client')

  // 检查当前路径是否在白名单中
  const checkIsInWhiteList = () => {
    // 定义不需要引导页的路由白名单
    const whiteList = [
      '/ad',
      '/ad/main',
      '/ad/pwa',
      '/h5app',
      '/payout-result',
      '/origin-iframe',
      '/test',
      '/test-pay',
      '/certificate'
    ]

    // 检查当前路径
    const pathname = window.location.pathname
    const hash = window.location.hash.replace('#', '')

    // 检查pathname或hash是否匹配白名单中的任何一个路径
    return (
      whiteList.some(path => {
        return pathname.startsWith(path) || hash === path || hash.startsWith(path + '/')
      }) ||
      // 或者通过路由名称判断
      router.currentRoute.value.name === ROUTES.PAYOUT_RESULT ||
      router.currentRoute.value.name === ROUTES.ORIGIN_IFRAME
    )
  }

  const init = () => {
    const href = window.location.href
    // 是否前往app页面，app页面特殊处理
    const isAppPage = window.location.pathname.startsWith('/h5app')
    // 判断是否在广告页面
    const isAdPage = window.location.pathname.startsWith('/ad')
    // 检查URL中是否包含inviteCode参数
    const inviteCode = _getUrlParamValue('inviteCode')

    if (isAppPage) {
      const realUrl = _getUrlParamValue('url')
      router.replace({ name: ROUTES.APP_LINK, query: { url: realUrl } })
      return
    }

    // 如果当前路径在白名单中或是PC设备或来自client的跳转，不进行引导页跳转
    if (checkIsInWhiteList() || isPC || isFromClient) {
      // 如果是来自client的跳转，需要设置首次进入标记
      if (isFromClient && isFirstEnter) {
        localStorage.setItem(PROP_IS_FIRST, 'true')
      }
      return
    }

    // 如果URL中包含邀请码，跳转到登录页面而不是引导页
    if (inviteCode) {
      const channelCode = _getUrlParamValue('channelCode') || 'prop'
      router.replace({ name: ROUTES.LOGIN, query: { isRegister: true, inviteCode, channelCode } })
      // 记录首次进入标记，避免下次再进入引导页
      if (isFirstEnter) {
        localStorage.setItem(PROP_IS_FIRST, 'true')
      }
      return
    }

    if (isFirstEnter && href.indexOf('/guide') === -1) {
      // 如果是广告页面，则继续保持在广告页面
      if (isAdPage) {
        if (window.location.pathname.includes('/pwa')) {
          router.replace({ name: ROUTES.AD_PWA })
        } else {
          router.replace({ name: ROUTES.AD })
        }
      } else {
        // 将要跳转的路由存储，start进行跳转
        currentRouteFullPath.value = href
        localStorage.setItem(PROP_IS_FIRST, 'true')
        // router.replace({ name: ROUTES.GUIDE })
      }
    } else if (!isFirstEnter && isAdPage) {
      // 如果进入过系统，去往广告页面则跳转到首页
      const channelCode =
        _getUrlParamValue('proChannelCode') || _getUrlParamValue('channelCode') || 'prop'
      window.location.href = `/?channelCode=${channelCode}`
    }
  }

  const nextStep = () => {
    if (step.value < 4) {
      step.value++
    }
  }

  return {
    init,
    currentRouteFullPath,
    step,
    nextStep
  }
})
