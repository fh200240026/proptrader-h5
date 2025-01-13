// 模拟保存推广埋点日志成功响应
export const mockSaveProBurialPointLogResponse = {
  code: '0000',
  msg: 'SUCCESS',
  data: true,
  codeAndMsg: ''
}

// 模拟保存推广埋点日志失败响应
export const mockSaveProBurialPointLogErrorResponse = {
  code: '9999',
  msg: 'Save burial point log failed',
  data: false,
  codeAndMsg: ''
}

/**
 * 模拟保存推广埋点日志
 * @param {Object} params
 * @returns {Promise}
 */
export async function saveProBurialPointLog(params) {
  console.log('params:saveProBurialPointLog:mock ', params)
  return mockSaveProBurialPointLogResponse
}

// 生成响应数据
export const getMockResponse = params => {
  return saveProBurialPointLog(params)
}
