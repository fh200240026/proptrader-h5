import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'

/**
 * 获取交易日志
 * @param {Object} params
 * @param {string} params.login - 账户
 * @param {number} [params.sort] - 排序方式：0.openTime↑，1.openTime↓...
 * @param {number} params.page - 页码
 * @param {number} params.limit - 每页条数
 * @param {string} [params.type] - 类型
 */
export const getTradingJournalApi = params => {
  return apiAdapter(
    `/${API_PREFIX}/getTradingLog`,
    {
      method: 'GET',
      params
    },
    {
      path: 'trading-journal.js',
      delay: 300,
      params
    }
  ).then(response => ({
    ...response,
    data: transformApiData(response.data)
  }))
}

// 转换API数据
const transformApiData = data => {
  if (!data) return []
  return data.map(item => ({
    ticket: item.ticket,
    openTime: item.open,
    type: item.typeStr,
    volume: Number(item.volume).toFixed(2),
    symbol: item.symbol,
    openPrice: Number(item.openPrice).toFixed(5),
    tp: item.tp || 0,
    sl: item.sl || 0,
    closeTime: item.close,
    closePrice: Number(item.closePrice).toFixed(5),
    profit: Number(item.profit).toFixed(2),
    duration: item.duration
  }))
}
