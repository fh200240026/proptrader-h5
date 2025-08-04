import { apiAdapter } from '@server/request/api-adapter'
import { API_PREFIX } from '@/config'

/**
 * 获取支付方式列表
 * @param {Object} params - 请求参数
 * @param {number} params.accountPrice - 账户价格
 * @returns {Promise<{
 *   code: string,
 *   msg: string,
 *   data: Array<{
 *     paymentMethods: number,
 *     paymentMethodsName: string,
 *     limits: number,
 *     balance: number
 *   }>
 * }>}
 */
export async function getPaymentMethodsApi(params = {}) {
  return apiAdapter(
    `/${API_PREFIX}/getPaymentMethods`,
    {
      method: 'GET',
      params
    },
    {
      path: 'get-payment-methods.js',
      params,
      delay: 500
    }
  )
}
