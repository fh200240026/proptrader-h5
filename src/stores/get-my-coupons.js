import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getMyCouponsApi } from '@/server/api/get-my-coupons'

export const useMyCouponsStore = defineStore('my-coupons', () => {
  const loading = ref(false)
  const error = ref(null)
  const myCoupons = ref(null)

  const fetchMyCoupons = async params => {
    try {
      loading.value = true
      error.value = null
      const response = await getMyCouponsApi(params)
      myCoupons.value = response.data
      return response.data
    } catch (err) {
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    error,
    myCoupons,
    fetchMyCoupons
  }
})
