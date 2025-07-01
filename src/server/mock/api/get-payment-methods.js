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
 * @param {Object} params - 请求参数
 * @param {number} params.accountPrice - 账户价格
 * @returns {Promise}
 */
export async function getPaymentMethods(params = {}) {
  // 在控制台输出账户价格，用于调试
  if (params.accountPrice) {
    console.log('Mock getPaymentMethods - accountPrice:', params.accountPrice)
  }

  return mockPaymentMethodsResponse
}

// 生成响应数据
export const getMockResponse = params => {
  return getPaymentMethods(params)
}
