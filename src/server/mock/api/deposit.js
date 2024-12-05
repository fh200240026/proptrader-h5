/**
 * 入金接口的mock数据
 * @param {Object} params - 请求参数
 * @returns {Object} 模拟的响应数据
 */
export default function depositMock(params) {
  return {
    code: '0000',
    msg: 'SUCCESS',
    data: {
      type: 0,
      payLink: 'https://example.com/pay',
      html: ''
    },
    codeAndMsg: ''
  }
}

// 生成响应数据
export const getMockResponse = params => {
  return depositMock(params)
}
