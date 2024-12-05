/**
 * 获取银行名称列表 Mock
 */
export const getMockResponse = () => {
  return {
    code: '0000',
    msg: 'SUCCESS',
    data: [
      {
        bankName: 'Bank of America',
        bankCode: 'BOA'
      },
      {
        bankName: 'Chase Bank',
        bankCode: 'CHASE'
      },
      {
        bankName: 'Wells Fargo',
        bankCode: 'WF'
      }
    ]
  }
}
