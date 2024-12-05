import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getDepositRecordApi } from '@/server/api/deposit-record'

export const useDepositRecordStore = defineStore('depositRecord', () => {
  // 状态
  const depositRecordData = ref({
    pageCount: 0,
    dataCount: 0,
    data: []
  })
  const loading = ref(false)
  const error = ref(null)

  // 获取入金记录数据
  const fetchDepositRecord = async params => {
    try {
      loading.value = true
      error.value = null
      //   const { data } = await getDepositRecordApi(params)
      const response = await getDepositRecordApi(params)
      const data = response.data
      console.log('response: ', response)
      console.log('data:depositRecordStore111 ', data)
      depositRecordData.value = data
      return depositRecordData.value
    } catch (err) {
      console.error('Error fetching deposit record:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    depositRecordData,
    loading,
    error,
    fetchDepositRecord
  }
})
