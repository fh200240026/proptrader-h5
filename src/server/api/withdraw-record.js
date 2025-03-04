import { apiAdapter } from '@/server/request/api-adapter'
import {
  WITHDRAW_RECORD_STATE,
  WITHDRAW_RECORD_STATE_MAP,
  WITHDRAW_RECORD_STATE_TEXT
} from '@/constants/enums'

/**
 * 获取出金记录
 * @param {Object} params 请求参数
 * @param {number} params.page 页码
 * @param {number} params.limit 每页条数
 * @param {string} [params.startDate] 开始日期
 * @param {string} [params.endDate] 截至日期
 * @returns {Promise}
 */
export const getWithdrawRecordApi = params => {
  return apiAdapter(
    `/user/funds/withdrawRecord`,
    {
      method: 'GET',
      params
    },
    {
      path: 'withdraw-record.js',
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
        const state = WITHDRAW_RECORD_STATE_MAP[stateCode] || 'unknown'
        // const stateStr = WITHDRAW_RECORD_STATE_TEXT[stateCode] || 'Unknown'

        return {
          withdrawAccountNo: item.withdrawAccountNo || '',
          withdrawAccountNname: item.withdrawAccountNname || '',
          withdrawUsdtUrl: item.withdrawUsdtUrl || '',
          orderNo: item.orderNo || '',
          currency: item.currency || 0,
          currencyStr: item.currencyStr || '',
          usdtAmount: item.usdtAmount || 0,
          exchangeRate: item.exchangeRate || 0,
          currencyAmount: item.currencyAmount || 0,
          state,
          stateStr: item.stateStr || '',
          finishTime: item.finishTime || '',
          createTime: item.createTime || ''
        }
      })
    }
  } catch (error) {
    console.error('Error transforming withdraw record data:', error)
    return {
      pageCount: 0,
      dataCount: 0,
      data: []
    }
  }
}
