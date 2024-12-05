/**
 * 更新银行账户状态的mock数据
 * @param {Object} params - 请求参数
 * @returns {Object} 模拟的响应数据
 */
export default function updateBankAccountMock(params) {
  return {
    code: '0000',
    msg: 'SUCCESS',
    data: {},
    codeAndMsg: ''
  }
}
