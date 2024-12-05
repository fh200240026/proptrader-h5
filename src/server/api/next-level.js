import { apiAdapter } from '@server/request/api-adapter'

/**
 * 进入下一阶段
 * @param {Object} params - 请求参数
 * @param {string} params.login - 账户login
 * @returns {Promise}
 */
export async function nextLevelApi(params) {
  return apiAdapter(
    '/ftmo/nextLevel',
    {
      method: 'GET',
      params
    },
    {
      path: 'next-level.js',
      params,
      delay: 2000
    }
  )
}
