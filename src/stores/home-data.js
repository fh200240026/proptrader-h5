import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getHomeDataApi } from '@/server/api/home-data'

export const useHomeDataStore = defineStore('homeData', () => {
  // 状态
  const homeData = ref({
    headData: [],
    videoData: [],
    productData: [],
    evaluateData: [],
    payoutData: [],
    pcVideoData: [],
    socialMediaData: []
  })
  const loading = ref(false)
  const error = ref(null)

  // 获取首页详细数据
  const fetchHomeData = async () => {
    try {
      loading.value = true
      error.value = null
      const { data } = await getHomeDataApi()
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

  // 强制刷新首页详细数据
  const refreshHomeData = async () => {
    try {
      loading.value = true
      error.value = null
      const { data } = await getHomeDataApi()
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
