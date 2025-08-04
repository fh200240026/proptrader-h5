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

  // 防重复请求的 Promise 缓存
  let fetchPromise = null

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

  return {
    homeData,
    loading,
    error,
    fetchHomeData,
    refreshHomeData
  }
})
