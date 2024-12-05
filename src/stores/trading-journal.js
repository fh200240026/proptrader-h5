import { defineStore } from 'pinia'
import { getTradingJournalApi } from '@/server/api/trading-journal'

export const useTradingJournalStore = defineStore('tradingJournal', {
  state: () => ({
    tradingLogs: [],
    loading: false,
    error: null,
    pageCount: 0
  }),

  actions: {
    async fetchTradingJournal(login, params = {}) {
      try {
        this.loading = true
        this.error = null
        const { data, total } = await getTradingJournalApi({
          login,
          ...params
        })
        this.tradingLogs = data
        this.pageCount = Math.ceil(total / (params.limit || 10))
        return {
          data: {
            trades: data
          }
        }
      } catch (error) {
        console.error('Failed to fetch trading journal:', error)
        this.error = error
        throw error
      } finally {
        this.loading = false
      }
    }
  }
})
