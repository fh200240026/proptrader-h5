import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getHomeApi } from '@/server/api/home'

export const useHomeStore = defineStore('home', () => {
  // 状态
  const homeData = ref({
    banners: [],
    msgs: [],
    coupons: {
      type: '',
      typeStr: '',
      discountRate: 0,
      expirationTime: '',
      accountSize: 0,
      invitationLink: '',
      referralNum: 0,
      loyaltyNum: 0,
      vipNum: 0
    }
  })
  const loading = ref(false)
  const error = ref(null)

  // 获取首页数据
  const fetchHomeData = async () => {
    try {
      loading.value = true
      error.value = null
      const { data } = await getHomeApi()
      homeData.value = data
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
      const { data } = await getHomeApi()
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
