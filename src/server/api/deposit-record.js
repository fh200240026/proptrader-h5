import { apiAdapter } from '@/server/request/api-adapter'
import {
  DEPOSIT_RECORD_STATE,
  DEPOSIT_RECORD_STATE_MAP,
  DEPOSIT_RECORD_STATE_TEXT
} from '@/constants/enums'

/**
 * 获取入金记录
 * @param {Object} params 请求参数
 * @param {number} params.page 页码
 * @param {number} params.limit 每页条数
 * @param {string} [params.startDate] 开始日期
 * @param {string} [params.endDate] 截至日期
 * @returns {Promise}
 */
export const getDepositRecordApi = params => {
  return apiAdapter(
    `/user/funds/depositRecord`,
    {
      method: 'GET',
      params
    },
    {
      path: 'deposit-record.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response)
  }))
}

// 数据转换方法
const transformApiData = (response = {}) => {
  try {
    const { data = [], pageCount = 0, dataCount = 0 } = response

    return {
      pageCount,
      dataCount,
      data: data.map(item => {
        // 确保state是字符串类型
        const stateCode = Number(item.state)
        const state = DEPOSIT_RECORD_STATE_MAP[stateCode] || 'unknown'
        // const stateStr = DEPOSIT_RECORD_STATE_TEXT[stateCode] || 'Unknown'

        return {
          orderNo: item.orderNo || '',
          currency: item.currency || 0,
          currencyStr: item.currencyStr || '',
          usdtAmount: item.usdtAmount || 0,
          exchangeRate: item.exchangeRate || 0,
          currencyAmount: item.currencyAmount || 0,
          realCurrencyAmount: item.realCurrencyAmount || 0,
          state,
          stateStr: item.stateStr || '',
          finishTime: item.finishTime || '',
          createTime: item.createTime || ''
        }
      })
    }
  } catch (error) {
    console.error('Error transforming deposit record data:', error)
    return {
      pageCount: 0,
      dataCount: 0,
      data: []
    }
  }
}
