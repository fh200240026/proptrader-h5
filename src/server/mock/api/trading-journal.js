import Mock from 'mockjs'

const Random = Mock.Random

// 生成模拟的交易日志数据
const generateTradingLogs = (count = 10) => {
  const logs = []
  for (let i = 0; i < count; i++) {
    const type = Random.pick(['BUY', 'SELL'])
    const volume = Random.float(0.01, 10, 2, 2)
    const openPrice = Random.float(1, 100, 5, 5)
    const closePrice = Random.float(1, 100, 5, 5)
    const profit = ((closePrice - openPrice) * (type === 'BUY' ? 1 : -1) * volume).toFixed(2)

    logs.push({
      ticket: Random.integer(10000, 99999),
      open: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      close: Random.datetime('yyyy-MM-dd HH:mm:ss'),
      typeStr: type,
      volume: volume.toString(),
      symbol: Random.pick(['EURUSD', 'GBPUSD', 'USDJPY', 'AUDUSD']),
      openPrice: openPrice.toString(),
      closePrice: closePrice.toString(),
      tp: Random.float(1, 100, 5, 5).toString(),
      sl: Random.float(1, 100, 5, 5).toString(),
      profit,
      duration: Random.integer(60, 3600)
    })
  }
  return logs
}

export function getMockResponse(params = {}) {
  const { page = 1, limit = 10 } = params
  const total = 100 // 总记录数
  const data = generateTradingLogs(limit)

  return {
    code: '0000',
    msg: 'SUCCESS',
    data,
    total
  }
}
