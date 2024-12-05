export function getMockResponse(params) {
  // 构建基础响应数据
  const responseData = {
    id: Math.floor(Math.random() * 1000000),
    proformaNo: `PF${Date.now()}`,
    balance: params.balance,
    accountType: params.leverage === 100 ? 'VBS Basic' : 'VBS Pro',
    platform: 'MT5',
    tradingAccountCurrency: 'USD',
    price: params.balance === 10000 ? 68.6 : params.balance === 5000 ? 33.6 : 0
  }

  // 如果传入了 referralCode，添加到响应数据中
  if (params.referralCode) {
    responseData.referralCode = params.referralCode
  }

  return {
    code: '0000',
    msg: 'SUCCESS',
    data: responseData
  }
}
