import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getCommissionLogApi } from '@/server/api/get-commission-log'

export const useCommissionLogStore = defineStore('commissionLog', () => {
  // 状态
  const commissionLogData = ref({
    salesNum: 0,
    salesAmount: 0,
    pageCount: 0,
    dataCount: 0,
    records: []
  })
  const loading = ref(false)
  const error = ref(null)

  // 获取佣金记录
  const fetchCommissionLog = async params => {
    try {
      loading.value = true
      error.value = null
      const { data } = await getCommissionLogApi(params)
      commissionLogData.value = data
      return commissionLogData.value
    } catch (err) {
      console.error('Error fetching commission log:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    commissionLogData,
    loading,
    error,
    fetchCommissionLog
  }
})
