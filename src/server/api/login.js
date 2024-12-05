import { apiAdapter } from '@server/request/api-adapter'

/**
 * 用户登录
 * @param {Object} params - 请求参数
 * @param {number} params.way - 登录方式：0.邮箱，1.手机号
 * @param {string} params.email - 邮箱(way=0时必传)
 * @param {string} params.password - 密码
 * @param {string} params.phoneNumberCode - 电话号码国际区号(way=1时必传)
 * @param {string} params.phoneNumber - 电话号码(way=1时必传)
 * @returns {Promise}
 */
export async function loginApi(params) {
  return apiAdapter(
    '/user/login',
    {
      method: 'POST',
      data: params
    },
    {
      path: 'login.js',
      params,
      delay: 2000
    }
  )
}
