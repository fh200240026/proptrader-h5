import { apiAdapter } from '@/server/request/api-adapter'

// 获取本地转账信息
export const getLocalTransferInfoApi = () => {
  return apiAdapter(
    `/user/funds/getLocalTransferInfo`,
    {
      method: 'GET'
    },
    {
      path: 'local-transfer.js',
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
      bankName = '',
      bankTitle = '',
      accountNumber = '',
      minAmount = 0,
      exchangeRate = 0
    } = data

    return {
      bankName,
      bankTitle,
      accountNumber,
      minAmount,
      exchangeRate
    }
  } catch (error) {
    console.error('Error transforming local transfer info data:', error)
    return {
      bankName: '',
      bankTitle: '',
      accountNumber: '',
      minAmount: 0,
      exchangeRate: 0
    }
  }
}
