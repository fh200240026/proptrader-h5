import { apiAdapter } from '@server/request/api-adapter'

/**
 * 忘记密码
 * @param {Object} params - 请求参数
 * @param {string} params.email - 邮箱
 * @param {string} params.otp - 验证码
 * @param {string} params.newPassword - 新密码
 * @returns {Promise}
 */
export async function forgetPasswordApi(params) {
  return apiAdapter(
    '/user/forgetPassword',
    {
      method: 'POST',
      data: params
    },
    {
      path: 'forget-password.js',
      params,
      delay: 2000
    }
  )
}
