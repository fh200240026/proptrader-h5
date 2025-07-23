import { apiAdapter } from '@server/request/api-adapter'

/**
 * 出金接口
 * @param {Object} params - 请求参数
 * @param {string} params.withdrawAccountId - 出金账户ID
 * @param {number} params.usdtAmount - 金额(单位：usdt)
 * @param {number} params.currency - 币种
 * @returns {Promise<Object>} 出金结果
 */
export async function withdrawFundsApi(params) {
  return apiAdapter(
    '/user/funds/withdraw',
    {
      method: 'POST',
      data: {
        ...params,
        platformType: 1
      }
    },
    {
      path: 'withdraw-funds.js',
      params,
      delay: 1000
    }
  )
}
