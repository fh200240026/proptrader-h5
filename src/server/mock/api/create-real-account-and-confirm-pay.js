export function getMockResponse(params) {
  return {
    code: '0000',
    msg: 'SUCCESS',
    data: {
      login: '12345678',
      balance: params.balance,
      password: 'mock_password',
      payLink: params.paymentMethods === 1 ? 'https://mock-payment-link.com' : '',
      linkType: params.paymentMethods === 1 ? 0 : 1,
      isNeedPopup: 1
    }
  }
}
