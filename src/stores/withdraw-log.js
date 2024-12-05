import { defineStore } from 'pinia'
import { ref } from 'vue'
import { withdrawLogApi } from '@/server/api/withdraw-log'

export const useWithdrawLogStore = defineStore('withdrawLog', () => {
  // 状态
  const withdrawLogData = ref({
    pageCount: 0,
    dataCount: 0,
    data: []
  })
  const loading = ref(false)
  const error = ref(null)

  // 获取提现记录数据
  const fetchWithdrawLog = async params => {
    try {
      loading.value = true
      error.value = null
      const { data } = await withdrawLogApi(params)
      withdrawLogData.value = data
      return withdrawLogData.value
    } catch (err) {
      console.error('Error fetching withdraw log:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    withdrawLogData,
    loading,
    error,
    fetchWithdrawLog
  }
})
