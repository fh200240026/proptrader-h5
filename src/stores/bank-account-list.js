import { defineStore } from 'pinia'
import { getBankAccountListApi } from '@/server/api/bank-account-list'

export const useBankAccountListStore = defineStore('bankAccountList', {
  state: () => ({
    bankAccounts: [],
    loading: false,
    error: null,
    pageCount: 0,
    dataCount: 0
  }),

  actions: {
    async fetchBankAccountList(params = {}) {
      try {
        this.loading = true
        this.error = null
        const { data, pageCount, dataCount } = await getBankAccountListApi(params)
        this.bankAccounts = data
        this.pageCount = pageCount
        this.dataCount = dataCount
        return {
          data,
          pageCount,
          dataCount
        }
      } catch (error) {
        console.error('Failed to fetch bank account list:', error)
        this.error = error
        throw error
      } finally {
        this.loading = false
      }
    }
  }
})
