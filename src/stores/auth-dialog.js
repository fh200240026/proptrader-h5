import { defineStore } from 'pinia'
import Cookies from 'js-cookie'
import { reactive, ref } from 'vue'
import router from '@/router'
import { ROUTES } from '@/constants/routes'
import { detectDeviceType } from '@/composables/useDeviceType'

export const useAuthStore = defineStore('auth', () => {
  // 状态
  const data = reactive({
    show: false
  })

  // 点击前判断是否登录
  const checkIsLogin = ({ showDialog = true } = {}) => {
    const token = Cookies.get('VEBSON_PROP_TRADER_TOKEN')
    if (token) return true

    // 检测设备类型
    const isPCDevice = detectDeviceType()

    if (isPCDevice || !showDialog) {
      // PC端直接跳转到登录页
      router.push({
        name: ROUTES.LOGIN
      })
    } else {
      // 移动端显示弹窗
      data.show = true
    }

    return false
  }

  return {
    data,
    checkIsLogin
  }
})
