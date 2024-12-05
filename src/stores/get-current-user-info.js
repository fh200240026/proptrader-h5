import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getCurrentUserInfoApi } from '@/server/api/get-current-user-info'
import { showToast } from 'vant'
import { TEXTS } from '@/constants/texts'
import defaultAvatar from '@images/avatar.png'

export const useCurrentUserInfoStore = defineStore(
  'currentUserInfo',
  () => {
    const userInfo = ref({})

    // 获取用户信息
    const getUserInfo = async () => {
      try {
        const response = await getCurrentUserInfoApi()
        if (response?.data) {
          userInfo.value = response.data
        }
        return userInfo.value
      } catch (error) {
        console.error('Failed to get user info:', error)
        showToast(TEXTS.ERRORS.USER.GET_INFO_FAILED)
        throw error
      }
    }

    // 更新用户信息
    const updateUserInfo = async info => {
      try {
        // TODO: 实现更新用户信息的接口请求
        userInfo.value = {
          ...userInfo.value,
          ...info
        }
      } catch (error) {
        console.error('Failed to update user info:', error)
        showToast(TEXTS.ERRORS.USER.UPDATE_INFO_FAILED)
        throw error
      }
    }

    // 登出
    const logout = async () => {
      try {
        // TODO: 实现登出的接口请求
        userInfo.value = {}
      } catch (error) {
        console.error('Failed to logout:', error)
        showToast(TEXTS.ERRORS.USER.LOGOUT_FAILED)
        throw error
      }
    }

    return {
      userInfo,
      getUserInfo,
      updateUserInfo,
      logout
    }
  },
  {
    persist: true
  }
)
