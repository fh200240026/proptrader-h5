import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'

// 获取佣金提现记录
export const getCommissionWithdrawLogApi = params => {
  return apiAdapter(
    `/ib/${API_PREFIX}/getCommissionWithdrawLog`,
    {
      method: 'GET',
      params
    },
    {
      path: 'get-commission-withdraw-log.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response)
  }))
}

// 数据转换方法
const transformApiData = (response = {}) => {
  try {
    const { pageCount = 0, dataCount = 0, data = [] } = response

    return {
      pageCount,
      dataCount,
      records: data.map(item => ({
        amount: item.amount || 0,
        state: item.state || '',
        stateStr: item.stateStr || '',
        createTime: item.createTime || ''
      }))
    }
  } catch (error) {
    console.error('Error transforming commission withdraw log data:', error)
    return {
      pageCount: 0,
      dataCount: 0,
      records: []
    }
  }
}
