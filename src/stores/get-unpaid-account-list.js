import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getUnPaidAccountListApi } from '@/server/api/get-unpaid-account-list'

export const useUnPaidAccountListStore = defineStore('unPaidAccountList', () => {
  // 状态
  const unPaidAccountListData = ref({
    pageCount: 0,
    dataCount: 0,
    data: []
  })
  const loading = ref(false)
  const error = ref(null)

  // 获取未支付账户列表数据
  const fetchUnPaidAccountList = async params => {
    try {
      loading.value = true
      error.value = null
      const { data } = await getUnPaidAccountListApi(params)
      unPaidAccountListData.value = data
      return unPaidAccountListData.value
    } catch (err) {
      console.error('Error fetching unpaid account list:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    unPaidAccountListData,
    loading,
    error,
    fetchUnPaidAccountList
  }
})
