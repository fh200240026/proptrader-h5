import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getBalanceApi } from '@/server/api/get-balance'
import { showToast } from 'vant'
import { TEXTS } from '@/constants/texts'

export const useBalanceStore = defineStore('balance', () => {
  const balance = ref(null)

  // 获取用户余额
  const getBalance = async () => {
    try {
      const response = await getBalanceApi()
      if (response?.data) {
        balance.value = response.data
      }
      return balance.value
    } catch (error) {
      console.error('Failed to get balance:', error)
      showToast(TEXTS.ERRORS.BALANCE.GET_BALANCE_FAILED)
      throw error
    }
  }

  return {
    balance,
    getBalance
  }
})
