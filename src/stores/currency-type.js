import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getCurrencyTypeApi } from '@/server/api/get-currency-type'

export const useCurrencyTypeStore = defineStore(
  'currencyType',
  () => {
    const currencyTypeList = ref([])
    const loading = ref(false)
    const currentCurrency = ref(null)

    /**
     * 获取币种类型列表
     */
    const fetchCurrencyTypeList = async params => {
      try {
        const response = await getCurrencyTypeApi(params)
        currencyTypeList.value = response.data
        return response.data
      } catch (error) {
        console.error('Failed to fetch currency type list:', error)
        throw error
      }
    }

    /**
     * 设置当前选中的币种信息
     */
    const setCurrentCurrency = currency => {
      console.log('currency: ', currency)
      currentCurrency.value = currency
    }

    return {
      currencyTypeList,
      loading,
      currentCurrency,
      fetchCurrencyTypeList,
      setCurrentCurrency
    }
  },
  {
    persist: {
      paths: ['currentCurrency']
    }
  }
)
