import { apiAdapter } from '@/server/request/api-adapter'

// 复活账户
export const resetAccountApi = ({ ftmoChallengeOrderId }) => {
  return apiAdapter(
    `/${import.meta.env.VITE_API_PREFIX}/resetAccount`,
    {
      method: 'POST',
      data: {
        ftmoChallengeOrderId
      }
    },
    {
      path: 'reset-account.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response.data)
  }))
}

// 数据转换方法
const transformApiData = (data = {}) => {
  try {
    return {
      ...data
    }
  } catch (error) {
    console.error('Error transforming reset account data:', error)
    return {}
  }
}
