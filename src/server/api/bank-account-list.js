import { apiAdapter } from '@/server/request/api-adapter'

/**
 * 获取银行账户列表
 * @param {Object} params
 * @param {number} params.page - 页码
 * @param {number} params.limit - 每页条数
 */
export const getBankAccountListApi = params => {
  return apiAdapter(
    `/user/info/bankAccountList`,
    {
      method: 'GET',
      params
    },
    {
      path: 'bank-account-list.js',
      delay: 300,
      params
    }
  ).then(response => ({
    ...response,
    data: transformApiData(response.data)
  }))
}

// 转换API数据
const transformApiData = data => {
  if (!data) return []
  return data.map(item => ({
    id: item.id,
    bankName: item.bankName,
    accountNo: item.accountNo,
    accountName: item.accountName,
    usdtUrl: item.usdtUrl,
    type: item.type,
    typeStr: item.typeStr,
    state: item.state,
    stateStr: item.stateStr,
    currency: item.currency,
    currencyStr: item.currencyStr,
    exchangeRate: item.exchangeRate
  }))
}
