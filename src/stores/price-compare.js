import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getPriceCompareListApi } from '@/server/api/price-compare'

export const usePriceCompareStore = defineStore('priceCompare', () => {
  // 状态
  const priceCompareList = ref([])
  const loading = ref(false)
  const error = ref(null)

  // 防重复请求的 Promise 缓存
  let fetchPromise = null
  let lastRequestParams = null

  // 检查参数是否相同
  const isSameParams = (params1, params2) => {
    if (!params1 || !params2) return false
    return (
      params1.challengeType === params2.challengeType && params1.accountSize === params2.accountSize
    )
  }

  // 获取价格对比列表
  const fetchPriceCompareList = async params => {
    // 如果参数相同且正在请求中，返回同一个 Promise
    if (fetchPromise && isSameParams(params, lastRequestParams)) {
      return fetchPromise
    }

    // 如果参数相同且已经有数据，直接返回
    if (isSameParams(params, lastRequestParams) && priceCompareList.value?.length > 0) {
      return { data: priceCompareList.value }
    }

    lastRequestParams = params
    fetchPromise = (async () => {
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
        fetchPromise = null // 请求完成后清除缓存
      }
    })()

    return fetchPromise
  }

  // 强制刷新价格对比列表
  const refreshPriceCompareList = async params => {
    // 强制刷新时清除缓存
    fetchPromise = null
    lastRequestParams = null

    try {
      loading.value = true
      error.value = null
      const response = await getPriceCompareListApi(params)
      priceCompareList.value = response.data
      lastRequestParams = params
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
