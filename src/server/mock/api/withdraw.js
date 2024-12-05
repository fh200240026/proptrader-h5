/**
 * 发起提现的mock数据
 * @param {Object} params - 请求参数
 * @returns {Object} 模拟的响应数据
 */
export default function withdrawMock(params) {
  return {
    code: '0000',
    msg: 'SUCCESS',
    data: {},
    codeAndMsg: ''
  }
}

// 生成响应数据
export const getMockResponse = params => {
  return withdrawMock(params)
}
