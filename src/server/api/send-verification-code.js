import { apiAdapter } from '@server/request/api-adapter'

/**
 * 发送邮箱验证码
 * @param {Object} params - 请求参数
 * @param {string} params.email - 邮箱地址
 * @param {string} params.type - 验证码类型 0.注册，1.忘记密码（注册OTP/忘记密码OTP等）
 * @param {number} [params.platformType] - 平台类型，忘记密码时传1
 * @returns {Promise}
 */
export async function sendVerificationCodeApi(params) {
  return apiAdapter(
    '/user/sendEmailOtp',
    {
      method: 'POST',
      data: params
    },
    {
      path: 'send-verification-code.js',
      params,
      delay: 2000
    }
  )
}

/**
 * 发送邮箱验证码2
 * @param {Object} params - 请求参数
 * @param {string} params.email - 邮箱地址
 * @param {string} params.type - 验证码类型 0.注册，1.忘记密码（注册OTP/忘记密码OTP等）
 * @param {string} params.countryId - 国家
 * @param {string} params.phone - 手机号
 * @returns {Promise}
 */
export async function sendVerificationCodeApiV2(params) {
  return apiAdapter(
    '/user/sendEmailOtpV2',
    {
      method: 'POST',
      data: params
    },
    {
      path: 'send-verification-code.js',
      params,
      delay: 2000
    }
  )
}

/**
 * 验证码类型枚举
 */
export const OTP_TYPES = {
  REGISTER: '注册OTP',
  FORGOT_PASSWORD: '忘记密码OTP',
  REGISTER_SUCCESS: '注册成功',
  KYC_APPROVED: 'KYC审核通过',
  MT5_ACCOUNT_OPENED: 'MT5账户开通',
  FTMO_ACCOUNT_OPENED: 'FTMO账户开通',
  FTMO_ACCOUNT_CLOSED: 'FTMO账户关闭',
  FTMO_ACCOUNT_UPGRADE: 'FTMO账户升级',
  IB_COMMISSION_DEDUCT: '扣除IB佣金',
  FTMO_TRIAL_EXPIRED: 'FTMO试用账户到期'
}
