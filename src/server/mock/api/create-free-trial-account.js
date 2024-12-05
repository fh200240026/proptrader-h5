export function getMockResponse(params) {
  return {
    code: '0000',
    msg: 'SUCCESS',
    data: {
      id: Math.floor(Math.random() * 1000000),
      login: `FT${Date.now()}`,
      balance: params.balance,
      password: `Pass${Math.random().toString(36).slice(2, 8)}`,
      accountType: params.leverage === 100 ? 'VBS Basic' : 'VBS Pro',
      platform: 'MT5',
      tradingAccountCurrency: 'USD'
    }
  }
}
