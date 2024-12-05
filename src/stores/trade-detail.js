import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getTradeDetailApi } from '@/server/api/trade-detail'

export const useTradeDetailStore = defineStore('tradeDetail', () => {
  // 状态
  const tradeDetailData = ref({})
  const loading = ref(false)
  const error = ref(null)

  // 获取交易详情数据
  const fetchTradeDetail = async login => {
    try {
      loading.value = true
      error.value = null
      const { data } = await getTradeDetailApi(login)
      tradeDetailData.value = data
      return tradeDetailData.value
    } catch (err) {
      console.error('Error fetching trade detail:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  // 强制刷新交易详情数据
  const refreshTradeDetail = async login => {
    try {
      loading.value = true
      error.value = null
      const { data } = await getTradeDetailApi(login)
      tradeDetailData.value = data
      return tradeDetailData.value
    } catch (err) {
      console.error('Error refreshing trade detail:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    tradeDetailData,
    loading,
    error,
    fetchTradeDetail,
    refreshTradeDetail
  }
})
