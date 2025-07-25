import { apiAdapter } from '@server/request/api-adapter'

/**
 * 获取可入金出金的币种
 * @returns {Promise<Object>} 币种列表
 * @returns {Array} response.data - 币种列表
 * @returns {number} response.data[].currency - 币种:0.USDT,1.PKR,2.INR,3.MYR
 * @returns {string} response.data[].currencyName - 币种名称
 * @returns {number} response.data[].exchangeRate - 汇率
 * @returns {number} response.data[].minDepositAmount - 最小可入金金额
 */
export async function getCurrencyTypeApi(params) {
  return apiAdapter(
    '/user/funds/getCurrencyType',
    {
      method: 'GET',
      params
    },
    {
      path: 'get-currency-type.js',
      delay: 1000
    }
  )
}
