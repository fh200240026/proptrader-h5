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

  // 根据不同的支付方式返回不同的支付链接
  if (params.paymentMethods === 1) {
    // USDT支付 - 外部链接
    response.data.payLink = 'https://example.com/pay/usdt-link'
    response.data.linkType = 0
  } else if (params.paymentMethods === 2) {
    // Easypaisa/Jazzcash支付 - 外部链接
    response.data.payLink = 'https://example.com/pay/easypaisa'
    response.data.linkType = 0
  } else if (params.paymentMethods === 3) {
    // Local Transfer支付 - 内部链接
    response.data.payLink = '/me/deposit-funds/add-deposit-funds/local-transfer'
    response.data.linkType = 1
  }

  return response
}
