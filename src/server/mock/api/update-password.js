import Mock from 'mockjs'

// 模拟修改密码成功响应
export const mockUpdatePasswordResponse = {
  code: '0000',
  msg: 'SUCCESS',
  data: {},
  codeAndMsg: ''
}

// 模拟修改密码失败响应
export const mockUpdatePasswordErrorResponse = {
  code: '9999',
  msg: 'Update password failed',
  data: {},
  codeAndMsg: ''
}

/**
 * 模拟修改密码
 * @param {Object} params
 * @returns {Promise}
 */
export async function updatePassword(params) {
  console.log('params:updatePassword:mock ', params)

  // 模拟旧密码错误的情况
  if (params.oldPassword === '123456') {
    return mockUpdatePasswordErrorResponse
  }

  return mockUpdatePasswordResponse
}

// 生成响应数据
export const getMockResponse = params => {
  return updatePassword(params)
}
