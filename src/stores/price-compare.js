import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getPriceCompareListApi } from '@/server/api/price-compare'

export const usePriceCompareStore = defineStore('priceCompare', () => {
  // 状态
  const priceCompareList = ref([])
  const loading = ref(false)
  const error = ref(null)

  // 获取价格对比列表
  const fetchPriceCompareList = async params => {
    try {
      loading.value = true
      error.value = null
      const response = await getPriceCompareListApi(params)
      priceCompareList.value = response.data
      return response
    } catch (err) {
      console.error('Error fetching price compare list:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  // 强制刷新价格对比列表
  const refreshPriceCompareList = async params => {
    try {
      loading.value = true
      error.value = null
      const response = await getPriceCompareListApi(params)
      priceCompareList.value = response.data
      return response
    } catch (err) {
      console.error('Error refreshing price compare list:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    priceCompareList,
    loading,
    error,
    fetchPriceCompareList,
    refreshPriceCompareList
  }
})
