import { defineStore } from 'pinia'
import { getIBBaseInfoApi } from '@/server/api/ib-base-info'

export const useIBBaseInfoStore = defineStore('ib-base-info', {
  state: () => ({
    ibBaseInfo: null,
    loading: false,
    error: null
  }),

  getters: {
    invitationCode: state => state.ibBaseInfo?.invitationCode || '',
    invitationLink: state => state.ibBaseInfo?.invitationLink || '',

    // 构建完整的邀请链接
    fullInviteLink: state => {
      const domain = window.location.origin
      const inviteCode = state.ibBaseInfo?.invitationCode || ''
      return `${domain}/#/login?inviteCode=${inviteCode}`
    }
  },

  actions: {
    async fetchIBBaseInfo() {
      try {
        this.loading = true
        this.error = null
        const response = await getIBBaseInfoApi()
        this.ibBaseInfo = response.data
        return response.data
      } catch (error) {
        console.error('Failed to fetch IB base info:', error)
        this.error = error.message || 'Failed to load IB data'
        throw error
      } finally {
        this.loading = false
      }
    }
  }
})
