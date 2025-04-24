import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getCommissionLevelApi } from '@/server/api/get-commission-level'

export const useCommissionLevelStore = defineStore('commissionLevel', () => {
  // 状态
  const commissionLevel = ref('')
  const loading = ref(false)
  const error = ref(null)

  // 获取佣金等级
  const fetchCommissionLevel = async () => {
    try {
      loading.value = true
      error.value = null
      const { data } = await getCommissionLevelApi()
      commissionLevel.value = data
      return commissionLevel.value
    } catch (err) {
      console.error('Error fetching commission level:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    commissionLevel,
    loading,
    error,
    fetchCommissionLevel
  }
})
