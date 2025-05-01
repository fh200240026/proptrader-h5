import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getCommissionWithdrawLogApi } from '@/server/api/get-commission-withdraw-log'

export const useCommissionWithdrawLogStore = defineStore('commissionWithdrawLog', () => {
  // 状态
  const commissionWithdrawLogData = ref({
    pageCount: 0,
    dataCount: 0,
    records: []
  })
  const loading = ref(false)
  const error = ref(null)

  // 获取佣金提现记录
  const fetchCommissionWithdrawLog = async params => {
    try {
      loading.value = true
      error.value = null
      const { data } = await getCommissionWithdrawLogApi(params)
      commissionWithdrawLogData.value = data
      return commissionWithdrawLogData.value
    } catch (err) {
      console.error('Error fetching commission withdraw log:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    commissionWithdrawLogData,
    loading,
    error,
    fetchCommissionWithdrawLog
  }
})
