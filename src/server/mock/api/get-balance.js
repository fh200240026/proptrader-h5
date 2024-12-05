// 模拟获取用户余额的响应
export const getMockResponse = () => {
  return {
    code: '0000',
    msg: 'SUCCESS',
    data: {
      walletBalance: 30.65,
      bonusBalance: 0,
      login: '729184',
      leverage: 100,
      productTypeStr: 'VBS Basic'
    }
  }
}
