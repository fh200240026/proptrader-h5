import { apiAdapter } from '@server/request/api-adapter'
import { API_PREFIX } from '@/config'

/**
 * 获取支付状态
 * @param {string} proformaNo - 订单编号
 * @returns {Promise<{
 *   code: string,
 *   msg: string,
 *   data: {
 *     payStatus: number // 0:支付失败，1:支付成功，2:支付中
 *   }
 * }>}
 */
export async function getPayStatusApi(proformaNo) {
  return apiAdapter(
    `/${API_PREFIX}/getPayStatus`,
    {
      method: 'GET',
      params: { proformaNo }
    },
    {
      path: 'get-pay-status.js',
      params: { proformaNo },
      delay: 500 // 添加500ms延迟模拟网络请求
    }
  )
}
