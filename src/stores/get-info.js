import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getInfoApi } from '@/server/api/get-info'
import { showToast } from 'vant'
import { TEXTS } from '@/constants/texts'

export const useInfoStore = defineStore('info', () => {
  const info = ref(null)

  // 获取个人信息
  const getInfo = async () => {
    try {
      const response = await getInfoApi()
      if (response?.data) {
        info.value = response.data
      }
      return info.value
    } catch (error) {
      console.error('Failed to get personal info:', error)
      showToast(TEXTS.ERRORS.PERSONAL_INFO.GET_INFO_FAILED)
      throw error
    }
  }

  // 更新个人信息
  const updateInfo = async data => {
    try {
      // TODO: 实现更新个人信息的接口请求
      info.value = {
        ...info.value,
        ...data
      }
    } catch (error) {
      console.error('Failed to update personal info:', error)
      showToast(TEXTS.ERRORS.PERSONAL_INFO.UPDATE_INFO_FAILED)
      throw error
    }
  }

  return {
    info,
    getInfo,
    updateInfo
  }
})
