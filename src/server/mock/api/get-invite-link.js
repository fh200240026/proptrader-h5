/**
 * 获取邀请链接的mock数据
 * @returns {Object} 模拟的响应数据
 */
export default function getInviteLinkMock() {
  return {
    code: '0000',
    msg: 'SUCCESS',
    data: 'https://client.vebson.com/propTrader/accounts/start?referrer=pkpk'
  }
}

// 生成响应数据
export const getMockResponse = () => {
  return getInviteLinkMock()
}
