// 模拟支付方式数据成功响应
export const mockPaymentMethodsResponse = {
  code: '0000',
  msg: 'SUCCESS',
  data: [
    {
      paymentMethods: 0,
      paymentMethodsName: 'Wallet'
    },
    {
      paymentMethods: 1,
      paymentMethodsName: 'USDT'
    },
    {
      paymentMethods: 2,
      paymentMethodsName: 'Easypaisa/Jazzcash'
    },
    {
      paymentMethods: 3,
      paymentMethodsName: 'Local Transfer'
    }
  ]
}

// 模拟支付方式数据失败响应
export const mockPaymentMethodsErrorResponse = {
  code: '9999',
  msg: 'Failed to get payment methods',
  data: null
}

/**
 * 模拟获取支付方式数据
 * @returns {Promise}
 */
export async function getPaymentMethods() {
  return mockPaymentMethodsResponse
}

// 生成响应数据
export const getMockResponse = () => {
  return getPaymentMethods()
}
