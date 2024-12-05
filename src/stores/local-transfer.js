import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getLocalTransferInfoApi } from '@/server/api/local-transfer'

export const useLocalTransferStore = defineStore('localTransfer', () => {
  // 状态
  const localTransferInfo = ref({
    bankName: '',
    bankTitle: '',
    accountNumber: '',
    minAmount: 0,
    exchangeRate: 0
  })
  const loading = ref(false)
  const error = ref(null)

  // 获取本地转账信息
  const fetchLocalTransferInfo = async () => {
    try {
      loading.value = true
      error.value = null
      const { data } = await getLocalTransferInfoApi()
      localTransferInfo.value = data
      return localTransferInfo.value
    } catch (err) {
      console.error('Error fetching local transfer info:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  // 强制刷新本地转账信息
  const refreshLocalTransferInfo = async () => {
    try {
      loading.value = true
      error.value = null
      const { data } = await getLocalTransferInfoApi()
      localTransferInfo.value = data
      return localTransferInfo.value
    } catch (err) {
      console.error('Error refreshing local transfer info:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    localTransferInfo,
    loading,
    error,
    fetchLocalTransferInfo,
    refreshLocalTransferInfo
  }
})
