import { defineStore } from 'pinia'
import { createFreeTrialAccountApi } from '@/server/api/create-free-trial-account'

export const useCreateFreeTrialAccountStore = defineStore('createFreeTrialAccount', {
  state: () => ({
    loading: false,
    error: null
  }),

  actions: {
    async createFreeTrialAccount(params) {
      try {
        const response = await createFreeTrialAccountApi(params)
        return response.data
      } catch (error) {
        console.error('Failed to create free trial account:', error)
        throw error
      }
    }
  }
})
