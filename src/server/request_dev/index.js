import axios from 'axios'
import { showToast } from 'vant'
import Cookies from 'js-cookie'
import router from '@/router'
import { ROUTES } from '@/constants/routes'
import { t, i18n } from '@/plugins/i18n'
import { canMakeRequest, setNetworkError } from '@/composables/useNetworkStatus'
import { AUTH_WHITE_LIST } from '@/config/white-list'
import { useAppsFlyerStore } from '@/stores/appsFlyer'
import { SUPPORTED_LOCALES_MAP } from '@/constants/enums'

// 创建 axios 实例
const service = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL_DEV || '/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
service.interceptors.request.use(
  config => {
    const { appsflyerid, deviceId } = useAppsFlyerStore()

    // 检查网络状态
    // if (!canMakeRequest()) {
    //   return Promise.reject(new Error(t('NETWORK.MESSAGE.CHECK_SETTINGS')))
    // }

    // 从cookies中获取token
    const token = Cookies.get('VEBSON_PROP_TRADER_TOKEN')
    const CHAT_TOKEN = localStorage.getItem('VEBSON_PRO_CHAT_TOKEN')

    // 检查当前路由
    const currentRoute = router.currentRoute.value.name
    console.log('Current route:', currentRoute)

    // 如果token不存在且当前路由不在白名单中，跳转到登录页
    if (!token && !AUTH_WHITE_LIST.includes(currentRoute)) {
      router.replace({ name: ROUTES.LOGIN })
      return Promise.reject(new Error(t('ERRORS.AUTH.FAILED')))
    }

    if (token) {
      config.headers['U-Auth-Token'] = token
    } else if (config.useChatToken && CHAT_TOKEN) {
      config.headers['U-Auth-Token'] = CHAT_TOKEN
    }
    // 添加设备ID,埋点用
    if (appsflyerid) {
      config.headers['x-web-uuid'] = appsflyerid
    }
    if (deviceId) {
      config.headers['device_id'] = deviceId
    }

    // 获取当前语言并映射到完整语言代码
    const currentLocale = i18n.global.locale.value
    const fullLocale = SUPPORTED_LOCALES_MAP[currentLocale] || 'en-US'
    config.headers['Accept-Language'] = fullLocale.replace('-', '_')

    return config
  },
  error => {
    console.error('Request error:', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  response => {
    const res = response.data

    // 重置网络错误状态
    setNetworkError(false)

    // 如果返回的状态码表示token无效或过期，也跳转到登录页
    if (res.code === '0003' || res.code === '0004' || res.code === '1001') {
      // 假设这些是token相关的错误码
      showToast(t('ERRORS.AUTH.EXPIRED'))
      Cookies.remove('VEBSON_PROP_TRADER_TOKEN')
      router.push({ name: ROUTES.LOGIN })
      return Promise.reject(new Error(t('ERRORS.AUTH.EXPIRED')))
    }

    // 修改判断条件：使用返回数据中的code判断是否成功
    if (res.code === '0000') {
      return res
    }
    // 统一将msg字段转换为message字段
    if (res.msg) {
      res.message = res.msg
    }
    return Promise.reject(res)
  },
  error => {
    console.error('Response error:', error)

    // 处理超时错误
    if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
      showToast(t('NETWORK.MESSAGE.TIMEOUT'))
      return Promise.reject(new Error(t('NETWORK.MESSAGE.TIMEOUT')))
    }

    // 设置网络错误状态
    if (error.message.includes('Network Error') || !navigator.onLine) {
      // setNetworkError(true)
      showToast(t('NETWORK.MESSAGE.REQUEST_FAILED'))
      return Promise.reject(new Error(t('NETWORK.MESSAGE.REQUEST_FAILED')))
    }

    // 如果是401错误，也跳转到登录页
    if (error.response?.status === 401) {
      showToast(t('ERRORS.AUTH.UNAUTHORIZED'))
      Cookies.remove('VEBSON_PROP_TRADER_TOKEN')
      router.push({ name: ROUTES.LOGIN })
      return Promise.reject(new Error(t('ERRORS.AUTH.UNAUTHORIZED')))
    }

    // 统一错误消息格式
    const errorMessage = error.msg || error.message || 'Request failed'
    error.message = errorMessage
    showToast(errorMessage)
    return Promise.reject(error)
  }
)

export default service
