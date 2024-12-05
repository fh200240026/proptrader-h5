export function getMockResponse(params) {
  const response = {
    code: '0000',
    msg: 'SUCCESS',
    data: {
      login: `MT5_${Math.floor(Math.random() * 1000000)}`,
      balance: params.balance || 10000,
      password: `Pass_${Math.random().toString(36).slice(2, 10)}`
    }
  }

  // 如果是 USDT 链接支付方式，添加支付链接
  if (params.paymentMethods === 1) {
    response.data.payLink = 'https://example.com/pay/usdt-link'
  }

  return response
}
