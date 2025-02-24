import { defineStore } from 'pinia'
import { ref } from 'vue'
import { PROP_IS_FIRST } from '@constants/enums'
import { useRouter } from 'vue-router'
import { ROUTES } from '@constants/routes'
import { _getUrlParamValue } from '@/utils'

export const useGuideStore = defineStore('guide', () => {
  const currentRouteFullPath = ref()
  const step = ref(0)

  const router = useRouter()
  const isFirstEnter = !localStorage.getItem(PROP_IS_FIRST)
  const init = () => {
    const href = window.location.href
    // 判断是否在广告页面
    const isAdPage = window.location.pathname.startsWith('/ad')
    // 是否前往app页面，app页面不判断
    const isAppPage = window.location.pathname.startsWith('/h5app')

    // 判断是否是支付成功页面(同时处理 /payout-success 和 #/payout-success 两种情况)
    const isPayoutSuccessPage =
      window.location.pathname.includes('payout-success') || // 处理 /payout-success
      window.location.hash.includes('payout-success') || // 处理 #/payout-success
      router.currentRoute.value.name === ROUTES.PAYOUT_SUCCESS

    if (isAppPage) {
      const realUrl = _getUrlParamValue('url')
      router.replace({ name: ROUTES.APP_LINK, query: { url: realUrl } })
      return
    }

    if (isPayoutSuccessPage) {
      router.replace({ name: ROUTES.PAYOUT_SUCCESS })
      return
    }

    // 判断是否第一次进入系统，如果是则进入引导页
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
        router.replace({ name: ROUTES.GUIDE })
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
