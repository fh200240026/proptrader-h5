import { defineStore } from 'pinia'
import { ref } from 'vue'
import { createRealAccountApi } from '@/server/api/create-account'

export const useCreateAccountStore = defineStore(
  'createAccount',
  () => {
    // 状态
    const accountData = ref(null)
    const loading = ref(false)
    const error = ref(null)

    // 创建账户
    const createRealAccount = async params => {
      try {
        loading.value = true
        error.value = null
        const { code, msg, data } = await createRealAccountApi(params)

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
      createRealAccount,
      clearAccountData
    }
  },
  {
    persist: true
  }
)
