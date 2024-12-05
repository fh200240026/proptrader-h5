import Mock from 'mockjs'

// 模拟进入下一阶段成功响应
export const mockNextLevelResponse = {
  code: '0000',
  msg: 'SUCCESS',
  data: {
    login: Mock.Random.string('number', 8) // 生成新的8位数字login
  },
  codeAndMsg: ''
}

// 模拟进入下一阶段失败响应
export const mockNextLevelErrorResponse = {
  code: '9999',
  msg: 'Failed to enter next level',
  data: {},
  codeAndMsg: ''
}

/**
 * 模拟进入下一阶段
 * @param {Object} params
 * @returns {Promise}
 */
export async function nextLevel(params) {
  console.log('params:nextLevel:mock ', params)
  return mockNextLevelResponse
}

// 生成响应数据
export const getMockResponse = params => {
  return nextLevel(params)
}
