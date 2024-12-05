import { mock } from 'mockjs'

const getMockResponse = () => ({
  code: '0000',
  msg: 'SUCCESS',
  pageCount: 10,
  dataCount: 100,
  data: mock({
    'data|10': [
      {
        'id|+1': 1,
        'bankName|1': ['IBO', 'ABC', 'ICBC', 'CCB'],
        accountNo: /\d{16,19}/,
        accountName: '@name',
        usdtUrl: '@string("lower", 32)',
        'type|1': ['数字货币', '银行卡', 'PerfectMoney账号'],
        typeStr: function () {
          return this.type
        },
        'state|1': ['禁用', '启用'],
        stateStr: function () {
          return this.state
        },
        'currency|1': [0, 1, 2],
        'currencyStr|1': ['USD', 'CNY', 'EUR'],
        'exchangeRate|1-10.2': 1
      }
    ]
  }).data
})

mock('/vebson/user/info/bankAccountList', 'get', getMockResponse)
