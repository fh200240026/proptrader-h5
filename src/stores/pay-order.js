import { defineStore } from 'pinia'
import { ref } from 'vue'

export const usePayOrderStore = defineStore(
  'pay-order',
  () => {
    const orderData = ref(null)

    const setOrderData = data => {
      orderData.value = data
    }

    return {
      orderData,
      setOrderData
    }
  },
  {
    persist: true
  }
)
