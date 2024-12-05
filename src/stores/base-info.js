import { defineStore } from 'pinia'
import { getBaseInfoApi } from '@/server/api/base-info'
import { updateBaseInfoApi } from '@/server/api/update-base-info'

export const useBaseInfoStore = defineStore('base-info', {
  state: () => ({
    baseInfo: null
  }),

  actions: {
    async fetchBaseInfo() {
      try {
        const response = await getBaseInfoApi()
        this.baseInfo = response.data
        return response.data
      } catch (error) {
        console.error('Failed to fetch base info:', error)
        throw error
      }
    },

    async updateBaseInfo(params) {
      try {
        const response = await updateBaseInfoApi(params)
        return response.data
      } catch (error) {
        console.error('Failed to update base info:', error)
        throw error
      }
    }
  }
})
