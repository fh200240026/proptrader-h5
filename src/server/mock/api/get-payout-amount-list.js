/**
 * 模拟提现成功列表API响应
 */

// 延迟函数
const delay = ms => new Promise(resolve => setTimeout(resolve, ms))

// 生成模拟提现成功数据
const generatePayoutData = () => {
  const users = [
    'john@example.com',
    'alice.smith@email.com',
    'mike.wilson@test.com',
    'sarah.johnson@mail.com',
    'david.brown@email.com',
    'lisa.davis@test.com',
    'chris.miller@mail.com',
    'jennifer.garcia@email.com'
  ]

  const amounts = [45.21, 156.78, 234.5, 89.99, 345.0, 123.45, 567.89, 78.34]

  return users.map((user, index) => ({
    userName: user,
    payoutAmount: amounts[index % amounts.length]
  }))
}

// 默认导出函数
export const getMockResponse = async (params = {}) => {
  // 模拟网络延迟
  await delay(200)

  const mockData = generatePayoutData()

  return {
    code: '0000',
    msg: 'SUCCESS',
    data: mockData
  }
}

export default getMockResponse
