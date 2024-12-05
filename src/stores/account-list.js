import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getAccountListApi } from '@/server/api/account-list'

export const useAccountListStore = defineStore('accountList', () => {
  // 状态
  const accountListData = ref({
    billingCount: 0,
    list: []
  })
  const loading = ref(false)
  const error = ref(null)

  // 获取账户列表数据
  const fetchAccountList = async () => {
    try {
      loading.value = true
      error.value = null
      const { data } = await getAccountListApi()
      accountListData.value = data
      return accountListData.value
    } catch (err) {
      console.error('Error fetching account list:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  // 强制刷新账户列表数据
  const refreshAccountList = async () => {
    try {
      loading.value = true
      error.value = null
      const { data } = await getAccountListApi()
      accountListData.value = data
      return accountListData.value
    } catch (err) {
      console.error('Error refreshing account list:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    accountListData,
    loading,
    error,
    fetchAccountList,
    refreshAccountList
  }
})
