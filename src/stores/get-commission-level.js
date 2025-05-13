import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getCommissionLevelV2Api } from '@/server/api/get-commission-level-v2'

export const useCommissionLevelStore = defineStore('commissionLevel', () => {
  // 状态
  const commissionLevel = ref('')
  const nextMonthLevel = ref('')
  const loading = ref(false)
  const error = ref(null)

  // 获取佣金等级
  const fetchCommissionLevel = async () => {
    try {
      loading.value = true
      error.value = null
      const { data } = await getCommissionLevelV2Api()
      commissionLevel.value = data.thisMonthLevel
      nextMonthLevel.value = data.nextMonthLevel
      return {
        commissionLevel: commissionLevel.value,
        nextMonthLevel: nextMonthLevel.value
      }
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
    nextMonthLevel,
    loading,
    error,
    fetchCommissionLevel
  }
})
