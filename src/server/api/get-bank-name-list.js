import { apiAdapter } from '@/server/request/api-adapter'

/**
 * 获取银行名称列表
 * @param {Object} params
 * @param {number} params.currency - 币种：0.usdt，1.pkr，2.inr，3.myr
 * @param {number} [params.type] - 0.代付，1.代收
 */
export const getBankNameListApi = params => {
  console.log('getBankNameListApi params:', params)
  return apiAdapter(
    '/user/info/bankNameList',
    {
      method: 'GET',
      params
    },
    {
      path: 'get-bank-name-list.js',
      delay: 300
    }
  )
}
