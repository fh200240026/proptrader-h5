// 模拟退出登录成功响应
export const mockLogoutResponse = {
  code: '0000',
  msg: 'SUCCESS',
  data: {},
  codeAndMsg: ''
}

// 模拟退出登录失败响应
export const mockLogoutErrorResponse = {
  code: '9999',
  msg: 'Logout failed',
  data: {},
  codeAndMsg: ''
}

/**
 * 模拟退出登录
 * @returns {Promise}
 */
export async function logout() {
  // 这里可以根据需要模拟成功或失败的情况
  // 目前默认返回成功
  return mockLogoutResponse
}

// 生成响应数据
export const getMockResponse = () => {
  return logout()
}
