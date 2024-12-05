import Mock from 'mockjs'

// 模拟重置密码成功响应
export const mockForgetPasswordResponse = {
  code: '0000',
  msg: 'SUCCESS',
  data: {},
  codeAndMsg: ''
}

// 模拟重置密码失败响应
export const mockForgetPasswordErrorResponse = {
  code: '9999',
  msg: 'Reset password failed',
  data: {},
  codeAndMsg: ''
}

/**
 * 模拟忘记密码
 * @param {Object} params
 * @returns {Promise}
 */
export async function forgetPassword(params) {
  console.log('params:forgetPassword:mock ', params)

  // 模拟验证码错误的情况
  if (params.otp === '000000') {
    return mockForgetPasswordErrorResponse
  }

  return mockForgetPasswordResponse
}

// 生成响应数据
export const getMockResponse = params => {
  return forgetPassword(params)
}
