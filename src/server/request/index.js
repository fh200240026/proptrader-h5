import axios from 'axios'
import { showToast } from 'vant'

// 创建 axios 实例
const service = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api', // 从环境变量获取 baseURL
  timeout: 15000, // 请求超时时间
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
service.interceptors.request.use(
  config => {
    console.log('config:request ', config)
    // 在发送请求之前做些什么
    const token = localStorage.getItem('token')
    console.log('token: ', token)
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
  },
  error => {
    // 对请求错误做些什么
    console.error('Request error:', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  response => {
    const res = response.data
    console.log('res:response:request ', res)
    // 这里可以根据后端的约定判断响应是否成功
    // if (res.code === 200) {
    if (res.code) {
      return res.data
    }
    showToast(res.message || 'Error')
    return Promise.reject(new Error(res.message || 'Error'))
  },
  error => {
    console.error('Response error:', error)
    showToast(error.message || 'Request failed')
    return Promise.reject(error)
  }
)

export default service
