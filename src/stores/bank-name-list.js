import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getBankNameListApi } from '@/server/api/get-bank-name-list'

export const useBankNameListStore = defineStore('bankNameList', () => {
  const bankNameList = ref([])
  const loading = ref(false)

  /**
   * 获取银行名称列表
   * @param {Object} params
   * @param {number} params.currency - 币种：0.usdt，1.pkr，2.inr，3.myr, 11.thb
   * @param {number} [params.type] - 0.代付，1.代收
   */
  const fetchBankNameList = async params => {
    console.log('params: ', params)
    try {
      loading.value = true
      const response = await getBankNameListApi(params)
      console.log('response:fetchBankNameList ', response)
      bankNameList.value = response.data || []
      return response.data
    } catch (error) {
      console.error('Failed to fetch bank name list:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  return {
    bankNameList,
    loading,
    fetchBankNameList
  }
})
