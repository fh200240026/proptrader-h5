import { apiAdapter } from '@/server/request/api-adapter'

// 获取用户余额
export const getBalanceApi = () => {
  return apiAdapter(
    `/user/funds/getBalance`,
    {
      method: 'GET',
      headers: {
        'Accept-Language': 'zh-CN'
      }
    },
    {
      path: 'get-balance.js',
      delay: 300
    }
  ).then(response => ({
    data: transformBalanceData(response.data)
  }))
}

// 数据转换方法
const transformBalanceData = (data = {}) => {
  try {
    if (!data) {
      return null
    }

    return {
      walletBalance: data.walletBalance,
      bonusBalance: data.bonusBalance,
      login: data.login,
      leverage: data.leverage,
      productTypeStr: data.productTypeStr
    }
  } catch (error) {
    console.error('Error transforming balance data:', error)
    return null
  }
}
