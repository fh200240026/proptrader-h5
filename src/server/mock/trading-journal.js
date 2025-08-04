import { mock } from 'mockjs'
import { API_PREFIX } from '@/config'

const getMockResponse = () => ({
  code: '0000',
  msg: 'SUCCESS',
  pageCount: 10,
  dataCount: 100,
  data: mock({
    'data|10': [
      {
        'ticket|100000-999999': 1,
        open: '@datetime("yyyy-MM-dd HH:mm:ss")',
        'type|1': ['买入', '卖出', 'BUY_LIMIT', 'SELL_LIMIT'],
        typeStr: function () {
          return this.type
        },
        'volume|0.01-1.0': 0.01,
        'symbol|1': ['EURUSD.e', 'GBPUSD.e', 'USDJPY.e'],
        'openPrice|1.0000-1.5000': 1.0,
        'tp|0-100': 0,
        'sl|0-100': 0,
        close: '@datetime("yyyy-MM-dd HH:mm:ss")',
        'closePrice|1.0000-1.5000': 1.0,
        'profit|-100-100': 1,
        'duration|1-3600': 1
      }
    ]
  }).data
})

mock(`/${API_PREFIX}/getTradingLog`, 'get', getMockResponse)
