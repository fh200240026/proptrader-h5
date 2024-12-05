import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getLeaderboardDataApi } from '@/server/api/leaderboard'

export const useLeaderboardStore = defineStore('leaderboard', () => {
  const leaderboardData = ref([])
  const loading = ref(false)
  const activeAmount = ref('all')

  // 获取排行榜数据
  const fetchLeaderboardData = async () => {
    try {
      loading.value = true
      const params = activeAmount.value !== 'all' ? { accountSize: activeAmount.value } : {}
      const data = await getLeaderboardDataApi(params)
      leaderboardData.value = data
    } catch (error) {
      console.error('Failed to fetch leaderboard data:', error)
      leaderboardData.value = []
    } finally {
      loading.value = false
    }
  }

  // 设置选中的金额
  const setActiveAmount = async amount => {
    activeAmount.value = amount
    await fetchLeaderboardData()
  }

  return {
    leaderboardData,
    loading,
    activeAmount,
    fetchLeaderboardData,
    setActiveAmount
  }
})
