/**
 * 获取可入金出金的币种的mock数据
 * @returns {Object} 模拟的响应数据
 */
export default function getMockResponse() {
  return {
    code: '0000',
    msg: 'SUCCESS',
    data: [
      {
        currency: 0,
        currencyName: 'USDT',
        exchangeRate: 1,
        minDepositAmount: 10
      },
      {
        currency: 1,
        currencyName: 'PKR',
        exchangeRate: 280.5,
        minDepositAmount: 2805
      },
      {
        currency: 2,
        currencyName: 'INR',
        exchangeRate: 83.2,
        minDepositAmount: 832
      },
      {
        currency: 3,
        currencyName: 'MYR',
        exchangeRate: 4.65,
        minDepositAmount: 47
      }
    ],
    codeAndMsg: ''
  }
}
