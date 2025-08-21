import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getHomeNewApi } from '@/server/api/home-new'

export const useHomeNewStore = defineStore('homeNew', () => {
  // 状态
  const homeData = ref({
    banners: [],
    popUps: [],
    couponCount: 0,
    combineCoupons: [],
    firstPrice: 0,
    ftmoChallengeOrderId: '',
    secondaryBanners: []
  })
  const loading = ref(false)
  const error = ref(null)

  // 一次性首页弹窗（会话级）标记
  // 刷新页面后会重置，仅在当前单页会话内有效
  const hasShownMobilePopup = ref(false)
  const hasShownPcPopup = ref(false)

  // 防重复请求的 Promise 缓存
  let fetchPromise = null

  // 设置是否显示新手指引
  // 判断是否第一次注册登录
  const isShowGuide = ref(localStorage.getItem('IS_SHOW_GUIDE') === 'true')
  const handleShowGuide = () => {
    localStorage.setItem('IS_SHOW_GUIDE', 'true')
    isShowGuide.value = true
  }
  const hideGuide = () => {
    localStorage.removeItem('IS_SHOW_GUIDE')
    isShowGuide.value = false
  }

  // 获取首页数据
  const fetchHomeData = async () => {
    // 如果已经在请求中，返回同一个 Promise
    if (fetchPromise) {
      return fetchPromise
    }

    // 如果已经有数据，直接返回 （注释,登录用户和未登录用户请求的结果不一致，不可缓存）
    // const hasData = homeData.value.banners?.length > 0
    // if (hasData) {
    //   return homeData.value
    // }

    fetchPromise = (async () => {
      try {
        loading.value = true
        error.value = null
        const { data } = await getHomeNewApi()
        console.log('data:getHomeNewApi ', data)
        homeData.value = data
        console.log('homeData.value:getHomeNewApi ', homeData.value)
        return homeData.value
      } catch (err) {
        console.error('Error fetching home data:', err)
        error.value = err
        throw err
      } finally {
        loading.value = false
        fetchPromise = null // 请求完成后清除缓存
      }
    })()

    return fetchPromise
  }

  // 强制刷新首页数据
  const refreshHomeData = async () => {
    try {
      loading.value = true
      error.value = null
      const { data } = await getHomeNewApi()
      homeData.value = data
      return homeData.value
    } catch (err) {
      console.error('Error refreshing home data:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  // 标记：首页弹窗已显示（mobile/pc）
  const markHomePopupShown = platform => {
    if (platform === 'mobile') {
      hasShownMobilePopup.value = true
    } else if (platform === 'pc') {
      hasShownPcPopup.value = true
    }
  }

  return {
    homeData,
    loading,
    error,
    isShowGuide,
    handleShowGuide,
    hideGuide,
    fetchHomeData,
    refreshHomeData,
    hasShownMobilePopup,
    hasShownPcPopup,
    markHomePopupShown
  }
})
