import { defineStore } from 'pinia'
import Cookies from 'js-cookie'
import { reactive, ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  // 状态
  const data = reactive({
    show: false
  })

  // 点击前判断是否登录
  const checkIsLogin = () => {
    const token = Cookies.get('VEBSON_PROP_TRADER_TOKEN')
    if (token) return true
    data.show = true
    return false
  }

  return {
    data,
    checkIsLogin
  }
})
