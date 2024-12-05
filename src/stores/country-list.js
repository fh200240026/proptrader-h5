import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getCountryListOptionsApi } from '@server/api/country-list'

export const useCountryListStore = defineStore('countryList', () => {
  // 状态
  const countryListOptions = ref([])
  const loading = ref(false)
  const error = ref(null)

  // 获取国家列表
  const fetchCountryListOptions = async () => {
    // 如果已有数据则直接返回
    if (countryListOptions.value.length > 0) {
      console.log(
        'countryListOptions.value.length > 0:pinia_store ',
        countryListOptions.value.length > 0
      )
      return countryListOptions.value
    }

    try {
      loading.value = true
      error.value = null
      const options = await getCountryListOptionsApi()
      countryListOptions.value = options
      return options
    } catch (err) {
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  // 强制刷新国家列表
  const refreshCountryListOptions = async () => {
    try {
      loading.value = true
      error.value = null
      const options = await getCountryListOptionsApi()
      countryListOptions.value = options
      return options
    } catch (err) {
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    countryListOptions,
    loading,
    error,
    fetchCountryListOptions,
    refreshCountryListOptions
  }
})
