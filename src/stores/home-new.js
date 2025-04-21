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

  // 获取首页数据
  const fetchHomeData = async () => {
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
    }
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
