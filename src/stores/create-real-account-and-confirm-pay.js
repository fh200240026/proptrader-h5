import { defineStore } from 'pinia'
import { ref } from 'vue'
import { createRealAccountAndConfirmPayApi } from '@/server/api/create-real-account-and-confirm-pay'

export const useCreateRealAccountAndConfirmPayStore = defineStore(
  'createRealAccountAndConfirmPay',
  () => {
    // 状态
    const accountData = ref(null)
    const loading = ref(false)
    const error = ref(null)

    // 创建账户并确认支付
    const createRealAccountAndConfirmPay = async params => {
      try {
        loading.value = true
        error.value = null
        const { code, msg, data } = await createRealAccountAndConfirmPayApi(params)

        if (code === '0000') {
          accountData.value = data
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
    const clearAccountData = () => {
      accountData.value = null
      error.value = null
    }

    return {
      accountData,
      loading,
      error,
      createRealAccountAndConfirmPay,
      clearAccountData
    }
  }
)
