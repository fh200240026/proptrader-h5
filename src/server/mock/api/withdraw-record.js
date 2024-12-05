import { WITHDRAW_RECORD_STATE } from '@/constants/enums'

export function getMockResponse() {
  return {
    code: '0000',
    msg: 'SUCCESS',
    pageCount: 2,
    dataCount: 15,
    data: [
      {
        withdrawAccountNo: '6222021234567890123',
        withdrawAccountNname: 'John Doe',
        withdrawUsdtUrl: 'TRC20: TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t',
        orderNo: 'W202312240001',
        currency: 1,
        currencyStr: 'USDT',
        usdtAmount: 1000,
        exchangeRate: 1,
        currencyAmount: 1000,
        state: WITHDRAW_RECORD_STATE.SUCCESS,
        finishTime: '2024-12-24 10:00:00',
        createTime: '2024-12-24 09:55:00'
      },
      {
        withdrawAccountNo: '6222021234567890124',
        withdrawAccountNname: 'Jane Smith',
        withdrawUsdtUrl: 'TRC20: TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t',
        orderNo: 'W202312230001',
        currency: 1,
        currencyStr: 'USDT',
        usdtAmount: 500,
        exchangeRate: 1,
        currencyAmount: 500,
        state: WITHDRAW_RECORD_STATE.REVIEWING,
        finishTime: '',
        createTime: '2024-12-23 15:25:00'
      }
    ]
  }
}
