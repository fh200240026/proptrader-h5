import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getCashableCommissionApi } from '@/server/api/get-cashable-commission'

export const useCashableCommissionStore = defineStore('cashableCommission', () => {
  // 状态
  const cashableCommission = ref(0)
  const loading = ref(false)
  const error = ref(null)

  // 获取可提现佣金金额
  const fetchCashableCommission = async () => {
    try {
      loading.value = true
      error.value = null
      const { data } = await getCashableCommissionApi()
      cashableCommission.value = data
      return cashableCommission.value
    } catch (err) {
      console.error('Error fetching cashable commission:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    cashableCommission,
    loading,
    error,
    fetchCashableCommission
  }
})
