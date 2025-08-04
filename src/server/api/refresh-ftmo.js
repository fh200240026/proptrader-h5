import { apiAdapter } from '@server/request/api-adapter'
import { API_PREFIX } from '@/config'

/**
 * 刷新FTMO账户数据
 * @param {Object} params - 请求参数
 * @param {string} params.login - 账户ID
 * @returns {Promise<Object>} 刷新结果
 */
export async function refreshFtmoAccountApi(params) {
  return apiAdapter(
    `/${API_PREFIX}/refresh`, // API URL
    {
      method: 'GET',
      params: { login: params.login } // Query parameters: { login: 'account_id' }
    },
    {
      path: 'refresh-ftmo.js', // Mock file path, relative to src/server/mock/api/
      params, // Params for mock function
      delay: 500
    }
  )
}
