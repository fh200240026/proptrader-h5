import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getWithdrawAccountFilterListApi } from '@/server/api/withdraw-account-filter-list'

export const useWithdrawAccountFilterListStore = defineStore('withdrawAccountFilterList', () => {
  // 状态
  const withdrawAccountList = ref([])
  const loading = ref(false)
  const error = ref(null)

  // 获取提现账户列表
  const fetchWithdrawAccountList = async () => {
    try {
      loading.value = true
      error.value = null
      const { data } = await getWithdrawAccountFilterListApi()
      withdrawAccountList.value = data
      console.log('withdrawAccountList: ', withdrawAccountList)
      return withdrawAccountList.value
    } catch (err) {
      console.error('Error fetching withdraw account list:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  // 重置状态
  const resetState = () => {
    withdrawAccountList.value = []
    loading.value = false
    error.value = null
  }

  return {
    withdrawAccountList,
    loading,
    error,
    fetchWithdrawAccountList,
    resetState
  }
})
