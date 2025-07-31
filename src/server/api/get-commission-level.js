import { apiAdapter } from '@/server/request/api-adapter'

// 获取佣金等级
export const getCommissionLevelApi = () => {
  return apiAdapter(
    `/ib/${import.meta.env.VITE_API_PREFIX}/getCommissionLevel`,
    {
      method: 'GET'
    },
    {
      path: 'get-commission-level.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response)
  }))
}

// 数据转换方法
const transformApiData = (response = {}) => {
  try {
    const { data = '' } = response
    return data
  } catch (error) {
    console.error('Error transforming commission level data:', error)
    return ''
  }
}
