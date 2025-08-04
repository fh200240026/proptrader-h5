import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'
// 获取证书信息
export const getCertificateApi = params => {
  return apiAdapter(
    `/${API_PREFIX}/certificate`,
    {
      method: 'GET',
      params
    },
    {
      path: 'certificate.js',
      delay: 300
    }
  ).then(response => ({
    data: transformCertificateData(response.data)
  }))
}

// 数据转换方法
const transformCertificateData = (data = {}) => {
  try {
    if (!data) {
      return null
    }

    return {
      userName: data.userName,
      balance: data.balance,
      passTime: data.passTime
    }
  } catch (error) {
    console.error('Error transforming certificate data:', error)
    return null
  }
}
