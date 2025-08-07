import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getActualAmountApi } from '@/server/api/actual-amount'

export const useActualAmountStore = defineStore('actualAmount', () => {
  const actualAmount = ref('')
  const loading = ref(false)
  let currentRequestId = 0

  // 获取实际金额
  const fetchActualAmount = async params => {
    // 生成新的请求ID
    const requestId = ++currentRequestId

    try {
      loading.value = true
      const response = await getActualAmountApi(params)

      // 只有当这是最新的请求时，才更新状态
      if (requestId === currentRequestId) {
        actualAmount.value = response.data
      } else {
        console.log('Ignored expired response:', { requestId, currentRequestId })
      }
    } finally {
      // 只有当这是最新的请求时，才更新loading状态
      if (requestId === currentRequestId) {
        loading.value = false
      }
    }
  }

  // 重置状态
  const resetState = () => {
    // 重置请求ID使得进行中的请求失效
    currentRequestId = 0
    actualAmount.value = ''
    loading.value = false
  }

  return {
    actualAmount,
    loading,
    fetchActualAmount,
    resetState
  }
})
