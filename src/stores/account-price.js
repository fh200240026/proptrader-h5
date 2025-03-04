import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getAccountPriceDataApi } from '@/server/api/account-price'

export const useAccountPriceStore = defineStore('accountPrice', () => {
  // 状态
  const accountPriceData = ref({
    options: [],
    conditionsMap: {},
    homeData: []
  })
  const loading = ref(false)
  const error = ref(null)

  // 获取账户价格数据
  const fetchAccountPriceData = async (challengeType = 0) => {
    // 如果已有数据则直接返回
    if (accountPriceData.value.options.length > 0) {
      return accountPriceData.value
    }

    try {
      loading.value = true
      error.value = null
      const { data } = await getAccountPriceDataApi(challengeType)
      console.log('Fetched account price data:', data)
      accountPriceData.value = data
      return accountPriceData.value
    } catch (err) {
      console.error('Error fetching account price data:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  // 获取默认选中的余额
  const getDefaultBalance = computed(() => {
    const defaultOption = accountPriceData.value.options.find(option => option.selectState === 1)
    return defaultOption ? defaultOption.value : accountPriceData.value.options[0]?.value
  })

  // 强制刷新账户价格数据
  const refreshAccountPriceData = async (params = {}) => {
    try {
      loading.value = true
      error.value = null
      const { data } = await getAccountPriceDataApi({
        challengeType: params.challengeType || 0,
        ...params
      })
      console.log('Refreshed account price data:', data)
      accountPriceData.value = data
      return accountPriceData.value
    } catch (err) {
      console.error('Error refreshing account price data:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    accountPriceData,
    loading,
    error,
    getDefaultBalance,
    fetchAccountPriceData,
    refreshAccountPriceData
  }
})
