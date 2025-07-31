import { apiAdapter } from '@/server/request/api-adapter'

// 获取可提现佣金金额
export const getCashableCommissionApi = () => {
  return apiAdapter(
    `/${import.meta.env.VITE_API_PREFIX}/getCashableCommission`,
    {
      method: 'GET'
    },
    {
      path: 'get-cashable-commission.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response)
  }))
}

// 数据转换方法
const transformApiData = (response = {}) => {
  try {
    const { data = 0 } = response
    return data
  } catch (error) {
    console.error('Error transforming cashable commission data:', error)
    return 0
  }
}
