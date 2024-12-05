export function getMockResponse() {
  return {
    code: '0000',
    msg: 'SUCCESS',
    data: [
      {
        id: 1,
        bankName: '',
        accountNo: '',
        accountName: '',
        usdtUrl: 'TRYxY6HLDhTTAakZfSerD2wGn6B15EZ1',
        type: '数字货币',
        typeStr: 'Digital Currency',
        state: '启用',
        stateStr: 'Enabled',
        currency: 1,
        currencyStr: 'USDT',
        exchangeRate: 1
      },
      {
        id: 2,
        bankName: 'Bank of America',
        accountNo: '1234567890',
        accountName: 'John Doe',
        usdtUrl: '',
        type: '银行卡',
        typeStr: 'Bank Card',
        state: '启用',
        stateStr: 'Enabled',
        currency: 2,
        currencyStr: 'USD',
        exchangeRate: 1
      }
    ]
  }
}
