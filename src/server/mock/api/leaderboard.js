import Mock from 'mockjs'

const Random = Mock.Random

// 生成排行榜数据
function generateLeaderboardData(count = 10) {
  return Array.from({ length: count }, (_, index) => ({
    ranking: index + 1,
    name: Random.name(),
    avatar: `https://picsum.photos/200/200?random=${Random.integer(1, 1000)}`,
    profit: Random.float(1000, 10000, 2, 2),
    equity: Random.float(1000, 10000, 2, 2),
    accountSize: Random.pick([5000, 10000, 25000, 50000, 100000, 200000]),
    gain: Random.float(1, 100, 2, 2),
    countryCode: Random.pick(['US', 'UK', 'CN', 'JP', 'KR', 'SG']),
    countryNameEn: Random.pick([
      'United States',
      'United Kingdom',
      'China',
      'Japan',
      'Korea',
      'Singapore'
    ]),
    countryNameZh: Random.pick(['美国', '英国', '中国', '日本', '韩国', '新加坡'])
  }))
}

/**
 * 获取 Mock 响应数据
 * @param {Object} params - 请求参数
 * @returns {Object} Mock 响应数据
 */
export function getMockResponse(params = {}) {
  const { accountSize } = params
  let data = generateLeaderboardData()
  console.log('Mock data generated:', data)

  // 如果指定了账户规模，则过滤数据
  if (accountSize) {
    data = data.filter(item => item.accountSize === Number(accountSize))
    console.log('Filtered data by accountSize:', accountSize, data)
  }

  const response = {
    code: '0000',
    msg: 'SUCCESS',
    data
  }
  console.log('Mock response:', response)
  return response
}
