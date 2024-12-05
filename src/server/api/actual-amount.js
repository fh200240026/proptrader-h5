import { apiAdapter } from '@/server/request/api-adapter'

// 获取实际支付金额
export const getActualAmountApi = ({ currency, amount, type }) => {
  return apiAdapter(
    `/user/funds/getActualAmount`,
    {
      method: 'GET',
      params: {
        currency,
        amount,
        type
      }
    },
    {
      path: 'actual-amount.js',
      delay: 300
    }
  ).then(response => ({
    data: response.data
  }))
}
