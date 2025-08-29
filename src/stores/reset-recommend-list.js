import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getResetRecommendListApi } from '@/server/api/get-reset-recommend-list'

export const useResetRecommendListStore = defineStore('resetRecommendList', () => {
  // 状态
  const recommendListData = ref([])
  const loading = ref(false)
  const error = ref(null)

  // 获取重置推荐产品列表数据
  const fetchResetRecommendList = async login => {
    try {
      loading.value = true
      error.value = null
      const { data } = await getResetRecommendListApi(login)

      // 按照sort字段排序
      const sortedData = data.sort((a, b) => (a.sort || 0) - (b.sort || 0))
      recommendListData.value = sortedData

      return sortedData
    } catch (err) {
      console.error('Error fetching reset recommend list:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  // 强制刷新推荐产品列表数据
  const refreshResetRecommendList = async login => {
    return fetchResetRecommendList(login)
  }

  // 清空数据
  const clearRecommendList = () => {
    recommendListData.value = []
    error.value = null
  }

  // 根据挑战类型过滤推荐产品
  const getRecommendByType = challengeType => {
    return recommendListData.value.filter(item => item.challengeType === challengeType)
  }

  return {
    recommendListData,
    loading,
    error,
    fetchResetRecommendList,
    refreshResetRecommendList,
    clearRecommendList,
    getRecommendByType
  }
})
