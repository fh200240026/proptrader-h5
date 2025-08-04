import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'

// 获取提现成功列表数据
export const getPayoutAmountListApi = () => {
  return apiAdapter(
    `/${API_PREFIX}/getPayoutAmountList`,
    {
      method: 'GET'
    },
    {
      path: 'get-payout-amount-list.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response.data)
  }))
}

// 数据转换方法
const transformApiData = (data = []) => {
  try {
    if (!Array.isArray(data)) {
      console.error('Expected an array for payout amount list data, but got:', typeof data)
      return []
    }

    return data.map(item => ({
      ...item
    }))
  } catch (error) {
    console.error('Error transforming payout amount list data:', error)
    return []
  }
}
