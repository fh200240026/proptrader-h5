// 模拟价格对比列表成功响应
export const mockPriceCompareResponse = {
  code: '0000',
  msg: 'SUCCESS',
  data: [
    {
      companyName: 'F***O',
      price: 13.0
    },
    {
      companyName: 'Funding***T',
      price: 15.0
    },
    {
      companyName: 'Funding***T',
      price: 15.0
    },
    {
      companyName: 'Funding***T',
      price: 15.0
    }
  ]
}

// 模拟价格对比列表失败响应
export const mockPriceCompareErrorResponse = {
  code: '9999',
  msg: 'Failed to get price compare list',
  data: []
}

/**
 * 模拟获取价格对比列表
 * @param {Object} params
 * @param {number} params.challengeType - 挑战类型
 * @param {number} params.accountSize - 账户大小
 * @returns {Promise}
 */
export async function getPriceCompareList(params) {
  // 可以根据参数返回不同的数据
  const { challengeType, accountSize } = params || {}

  // 根据不同的挑战类型和账户大小返回不同的价格
  const basePrice =
    challengeType === 0 ? 10 : challengeType === 1 ? 8 : challengeType === 3 ? 6 : 12
  const sizeMultiplier = accountSize ? Math.log10(accountSize / 1000) : 1

  return {
    ...mockPriceCompareResponse,
    data: mockPriceCompareResponse.data.map(item => ({
      ...item,
      price: Math.round((basePrice + item.price * sizeMultiplier) * 100) / 100
    }))
  }
}

// 生成响应数据
export const getMockResponse = params => {
  return getPriceCompareList(params)
}
