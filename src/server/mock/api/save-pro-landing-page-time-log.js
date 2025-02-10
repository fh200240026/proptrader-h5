// 模拟保存落地页停留时间日志成功响应
export const mockSaveProLandingPageTimeLogResponse = {
  code: '0000',
  msg: 'SUCCESS',
  data: {
    id: 1888469340390142000,
    deviceId: '1'
  }
}

// 模拟保存落地页停留时间日志失败响应
export const mockSaveProLandingPageTimeLogErrorResponse = {
  code: '9999',
  msg: 'Save landing page time log failed',
  data: null
}

/**
 * 模拟保存落地页停留时间日志
 * @param {Object} params
 * @returns {Promise}
 */
export async function saveProLandingPageTimeLog(params) {
  console.log('params:saveProLandingPageTimeLog:mock ', params)
  return mockSaveProLandingPageTimeLogResponse
}

// 生成响应数据
export const getMockResponse = params => {
  return saveProLandingPageTimeLog(params)
}
