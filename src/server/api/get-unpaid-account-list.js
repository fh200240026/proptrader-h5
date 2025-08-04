import { apiAdapter } from '@/server/request/api-adapter'
import { PAY_STATE, PAY_STATE_TEXT } from '@/constants/enums'
import { API_PREFIX } from '@/config'

// 获取未支付账户列表数据
export const getUnPaidAccountListApi = params => {
  return apiAdapter(
    `/${API_PREFIX}/getUnPaidAccountList`,
    {
      method: 'GET',
      params
    },
    {
      path: 'get-unpaid-account-list.js',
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
      data: data.map(item => ({
        id: item.id || 0,
        balance: item.balance || 0,
        proformaNo: item.proformaNo || '',
        date: item.date || '',
        price: item.price || 0,
        orderAmount: item.orderAmount || 0,
        accountTypeStr: item.accountTypeStr || '',
        isResetOrder: item.isResetOrder || 0,
        remainingSeconds: item.remainingSeconds || 0,
        payState: item.payState ?? PAY_STATE.WAITING,
        // payStateStr: PAY_STATE_TEXT[item.payState] || PAY_STATE_TEXT[PAY_STATE.WAITING]
        payStateStr: item.payStateStr || ''
      }))
    }
  } catch (error) {
    console.error('Error transforming unpaid account list data:', error)
    return {
      pageCount: 0,
      dataCount: 0,
      data: []
    }
  }
}
