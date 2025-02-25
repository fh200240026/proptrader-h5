// 模拟保存埋点日志成功响应
export const mockSaveBurialPointLogResponse = {
  code: '0000',
  msg: 'SUCCESS',
  data: true,
  codeAndMsg: ''
}

// 模拟保存埋点日志失败响应
export const mockSaveBurialPointLogErrorResponse = {
  code: '9999',
  msg: 'Save burial point log failed',
  data: false,
  codeAndMsg: ''
}

/**
 * 模拟保存埋点日志
 * @param {Object} params
 * @returns {Promise}
 */
export async function saveBurialPointLog(params) {
  console.log('params:saveBurialPointLog:mock ', params)
  return mockSaveBurialPointLogResponse
}

// 生成响应数据
export const getMockResponse = params => {
  return saveBurialPointLog(params)
}
