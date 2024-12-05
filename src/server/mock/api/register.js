import Mock from 'mockjs'

// 模拟注册成功响应
export const mockRegisterResponse = {
  code: '0000',
  msg: 'SUCCESS',
  data: Mock.Random.integer(1, 1000), // 模拟用户ID
  codeAndMsg: ''
}

// 模拟注册失败响应
export const mockRegisterErrorResponse = {
  code: '9999',
  msg: 'Registration failed',
  data: {},
  codeAndMsg: ''
}

/**
 * 模拟注册
 * @param {Object} params
 * @returns {Promise}
 */
export async function register(params) {
  console.log('params:register:mock ', params)
  // 模拟邮箱已存在的情况
  if (params.email === 'exists@example.com') {
    return mockRegisterErrorResponse
  }

  return {
    ...mockRegisterResponse,
    data: Mock.Random.integer(1, 1000) // 生成随机用户ID
  }
}

// 生成响应数据
export const getMockResponse = params => {
  return register(params)
}
