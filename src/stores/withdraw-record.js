import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getWithdrawRecordApi } from '@/server/api/withdraw-record'

export const useWithdrawRecordStore = defineStore('withdrawRecord', () => {
  // 状态
  const withdrawRecordData = ref({
    pageCount: 0,
    dataCount: 0,
    data: []
  })
  const loading = ref(false)
  const error = ref(null)

  // 获取出金记录数据
  const fetchWithdrawRecord = async params => {
    try {
      loading.value = true
      error.value = null
      const response = await getWithdrawRecordApi(params)
      const data = response.data
      withdrawRecordData.value = data
      return withdrawRecordData.value
    } catch (err) {
      console.error('Error fetching withdraw record:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    withdrawRecordData,
    loading,
    error,
    fetchWithdrawRecord
  }
})
