import { apiAdapter } from '@server/request/api-adapter'

/**
 * 获取支付方式列表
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
export async function getPaymentMethodsApi() {
  return apiAdapter(
    '/ftmo/getPaymentMethods',
    {
      method: 'GET'
    },
    {
      path: 'get-payment-methods.js',
      params: {},
      delay: 500
    }
  )
}
