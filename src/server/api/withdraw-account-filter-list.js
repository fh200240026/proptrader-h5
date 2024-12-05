import { apiAdapter } from '@/server/request/api-adapter'

// 获取提现账户列表
export const getWithdrawAccountFilterListApi = () => {
  return apiAdapter(
    `/user/funds/withdrawAccountFilterList`,
    {
      method: 'GET'
    },
    {
      path: 'withdraw-account-filter-list.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response.data)
  }))
}

// 数据转换方法
const transformApiData = (data = []) => {
  try {
    return data.map(item => ({
      id: item.id || 0,
      bankName: item.bankName || '',
      accountNo: item.accountNo || '',
      accountName: item.accountName || '',
      usdtUrl: item.usdtUrl || '',
      type: item.type || '',
      typeStr: item.typeStr || '',
      state: item.state || '',
      stateStr: item.stateStr || '',
      currency: item.currency || 0,
      currencyStr: item.currencyStr || '',
      exchangeRate: item.exchangeRate || 0
    }))
  } catch (error) {
    console.error('Error transforming withdraw account filter list data:', error)
    return []
  }
}
