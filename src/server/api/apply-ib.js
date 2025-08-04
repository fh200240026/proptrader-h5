import { apiAdapter } from '@server/request/api-adapter'
import { API_PREFIX } from '@/config'
/**
 * 申请成为 IB
 * @param {Object} params - 请求参数
 * @param {string} params.firstName - 名
 * @param {string} params.lastName - 姓
 * @returns {Promise<Object>} 申请结果
 */
export async function applyIbApi(params) {
  return apiAdapter(
    `/${API_PREFIX}/applyIb`,
    {
      method: 'POST',
      data: params
    },
    {
      path: 'ib/apply-ib.js',
      params,
      delay: 1000
    }
  )
}
