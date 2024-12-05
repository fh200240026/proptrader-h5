import Mock from 'mockjs'

// 模拟发送邮箱验证码响应
export const mocksendVerificationCodeResponse = {
  code: '0000',
  msg: 'SUCCESS',
  data: {},
  codeAndMsg: ''
}

// 模拟失败情况的响应
export const mockSendVerificationCodeErrorResponse = {
  code: '9999',
  msg: 'Invalid Email Addresses',
  data: {},
  codeAndMsg: ''
}

// 模拟验证码数据
export const mockVerificationCodes = new Map()

// 模拟发送验证码响应
export const mockSendCodeResponse = {
  code: '0000',
  data: {
    expireTime: Date.now() + 5 * 60 * 1000 // 5分钟后过期
  },
  codeAndMsg: '',
  // 自定义（非接口文档原有）
  message: 'Verification code sent successfully'
}
/**
 * 发送验证码
 * @param {string} email
 * @returns {Promise}
 */

export async function sendVerificationCode(params) {
  // 生成6位随机验证码
  const code = Math.floor(100000 + Math.random() * 900000).toString()
  mockVerificationCodes.set(params.email, {
    code,
    expireTime: Date.now() + 5 * 60 * 1000 // 5分钟后过期
  })
  console.log('Verification code for:mock', params.email, ':', code) // 在实际项目中应该删除这行
  console.log('mockVerificationCodes:mock ', mockVerificationCodes)
  return mockSendCodeResponse
}

// 生成完整的国家列表响应数据
export const getMockResponse = params => {
  return sendVerificationCode(params)
}
