import { defineStore } from 'pinia'
import { ref } from 'vue'
import { confirmPayApi } from '@/server/api/confirm-pay'

export const useConfirmPayStore = defineStore('confirmPay', () => {
  // 状态
  const paymentData = ref(null)
  const loading = ref(false)
  const error = ref(null)

  // 确认支付
  const confirmPay = async params => {
    try {
      loading.value = true
      error.value = null
      const { code, msg, data } = await confirmPayApi(params)

      if (code === '0000') {
        paymentData.value = data
        return data
      } else {
        throw new Error(msg)
      }
    } catch (err) {
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  // 清除数据
  const clearPaymentData = () => {
    paymentData.value = null
    error.value = null
  }

  return {
    paymentData,
    loading,
    error,
    confirmPay,
    clearPaymentData
  }
})
