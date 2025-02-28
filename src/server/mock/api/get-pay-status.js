// 模拟支付状态成功响应
export const mockPayStatusResponse = {
  code: '0000',
  msg: 'SUCCESS',
  data: {
    payStatus: 2 // 默认支付中状态
  }
}

// 模拟支付状态失败响应
export const mockPayStatusErrorResponse = {
  code: '9999',
  msg: 'Failed to get payment status',
  data: null
}

/**
 * 模拟获取支付状态
 * @param {Object} params
 * @param {string} params.proformaNo - 订单编号
 * @returns {Promise}
 */
export async function getPayStatus(params) {
  // 这里可以根据不同的订单号返回不同的支付状态
  const { proformaNo } = params
  if (!proformaNo) {
    return mockPayStatusErrorResponse
  }

  // 模拟不同订单号对应不同支付状态
  const lastChar = proformaNo.slice(-1)
  const statusMap = {
    0: 0, // 失败
    1: 1, // 成功
    2: 2 // 处理中
  }

  return {
    ...mockPayStatusResponse,
    data: {
      payStatus: statusMap[lastChar] ?? 2 // 默认处理中
    }
  }
}

// 生成响应数据
export const getMockResponse = params => {
  return getPayStatus(params)
}
