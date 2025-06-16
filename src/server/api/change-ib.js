import { apiAdapter } from '@server/request/api-adapter'

/**
 * 修改密码
 * @param {Object} params - 请求参数
 * @returns {Promise}
 */
export async function updateIb(params) {
  return apiAdapter(
    '/user/info/updateIb',
    {
      method: 'POST',
      data: params
    },
    {
      path: 'change-ib.js',
      params,
      delay: 2000
    }
  )
}
