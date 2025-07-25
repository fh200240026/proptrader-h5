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

  // 防重复请求的 Promise 缓存
  let fetchPromise = null

  // 获取首页详细数据
  const fetchHomeData = async () => {
    // 如果已经在请求中，返回同一个 Promise
    if (fetchPromise) {
      return fetchPromise
    }

    // 如果已经有数据，直接返回
    const hasData =
      homeData.value.socialMediaData?.length > 0 ||
      homeData.value.headData?.length > 0 ||
      homeData.value.videoData?.length > 0
    if (hasData) {
      return homeData.value
    }

    fetchPromise = (async () => {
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
        fetchPromise = null // 请求完成后清除缓存
      }
    })()

    return fetchPromise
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
