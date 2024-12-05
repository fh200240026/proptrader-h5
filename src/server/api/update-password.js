import { apiAdapter } from '@server/request/api-adapter'

/**
 * 修改密码
 * @param {Object} params - 请求参数
 * @param {string} params.oldPassword - 旧密码
 * @param {string} params.newPassword - 新密码
 * @returns {Promise}
 */
export async function updatePasswordApi(params) {
  return apiAdapter(
    '/user/info/updatePassword',
    {
      method: 'POST',
      data: params
    },
    {
      path: 'update-password.js',
      params,
      delay: 2000
    }
  )
}
