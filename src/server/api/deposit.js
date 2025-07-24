import { apiAdapter } from '@server/request/api-adapter'

/**
 * 入金接口
 * @param {Object} params - 请求参数
 * @param {number} params.currency - 币种:0.USDT,1.PKR,2.INR,3.MYR
 * @param {number} params.usdtAmount - 金额(单位：usdt)
 * @param {string} [params.bankCode] - 银行编码
 * @returns {Promise<Object>} 入金结果
 */
export async function depositApi(params) {
  return apiAdapter(
    '/user/funds/deposit',
    {
      method: 'POST',
      data: params
    },
    {
      path: 'deposit.js',
      params,
      delay: 1000
    }
  )
}
/**
 * 入金接口
 * @param {Object} params - 请求参数
 * @param {number} params.currency - 币种:0.USDT,1.PKR,2.INR,3.MYR
 * @param {number} params.usdtAmount - 金额(单位：usdt)
 * @param {string} [params.bankCode] - 银行编码
 * @returns {Promise<Object>} 入金结果
 */
export async function depositV2Api(params) {
  return apiAdapter(
    '/front/account/depositV2',
    {
      method: 'POST',
      data: params,
      baseURL: import.meta.env.VITE_API_BASE_URL_BINO
    },
    {
      path: 'deposit.js',
      params,
      delay: 1000
    }
  )
}
