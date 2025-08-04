import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'

/**
 * 获取账户密码
 * @param {string} login - 账户ID
 * @returns {Promise<{passMain: string, passInvestor: string}>}
 */
export const getPasswordApi = login => {
  return apiAdapter(
    `/${API_PREFIX}/getPassword`,
    {
      method: 'GET',
      params: { login }
    },
    {
      path: 'get-password.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response.data)
  }))
}

// 数据转换方法
const transformApiData = (data = {}) => {
  try {
    const {
      passMain = '',
      passInvestor = '',
      tradePlatform = 0,
      host = '',
      androidUrl = '',
      iosUrl = '',
      webUrl = '',
      winUrl = ''
    } = data
    return {
      passMain,
      passInvestor,
      tradePlatform,
      host,
      androidUrl,
      iosUrl,
      webUrl,
      winUrl
    }
  } catch (error) {
    console.error('Error transforming password data:', error)
    return {
      passMain: '',
      passInvestor: ''
    }
  }
}
