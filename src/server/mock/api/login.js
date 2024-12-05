import Mock from 'mockjs'

// 模拟登录成功响应
export const mockLoginResponse = {
  code: '0000',
  msg: 'SUCCESS',
  data: {
    token: Mock.Random.string('lower', 32) // 模拟返回token
  },
  codeAndMsg: ''
}

// 模拟登录失败响应
export const mockLoginErrorResponse = {
  code: '9999',
  msg: 'Login failed',
  data: {},
  codeAndMsg: ''
}

/**
 * 模拟登录
 * @param {Object} params
 * @returns {Promise}
 */
export async function login(params) {
  console.log('params:login:mock ', params)

  // 模拟登录失败情况
  if (params.way === 0 && params.email === 'error@example.com') {
    return mockLoginErrorResponse
  }

  if (params.way === 1 && params.phoneNumber === '12345678') {
    return mockLoginErrorResponse
  }

  return mockLoginResponse
}

// 生成响应数据
export const getMockResponse = params => {
  return login(params)
}
