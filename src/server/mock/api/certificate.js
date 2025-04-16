// 模拟获取证书信息的响应
export const getMockResponse = () => {
  return {
    code: '0000',
    msg: 'SUCCESS',
    data: {
      userName: 'John Smith',
      balance: 10000,
      passTime: '2025-04-20T10:30:45'
    }
  }
}
