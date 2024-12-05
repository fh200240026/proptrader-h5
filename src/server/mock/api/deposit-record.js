export function getMockResponse() {
  return {
    code: '0000',
    msg: 'SUCCESS',
    pageCount: 2,
    dataCount: 15,
    data: [
      {
        orderNo: 'D202312240001',
        currency: 1,
        currencyStr: 'USDT',
        usdtAmount: 1000,
        exchangeRate: 1,
        currencyAmount: 1000,
        realCurrencyAmount: 1000,
        state: '成功',
        stateStr: 'Success',
        finishTime: '2024-12-24 10:00:00',
        createTime: '2024-12-24 09:55:00'
      },
      {
        orderNo: 'D202312230001',
        currency: 1,
        currencyStr: 'USDT',
        usdtAmount: 500,
        exchangeRate: 1,
        currencyAmount: 500,
        realCurrencyAmount: 500,
        state: '成功',
        stateStr: 'Success',
        finishTime: '2024-12-23 15:30:00',
        createTime: '2024-12-23 15:25:00'
      }
    ]
  }
}
