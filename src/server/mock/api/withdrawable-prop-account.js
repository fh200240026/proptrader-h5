/**
 * 查询可提现的Prop trader账户的mock数据
 * @returns {Object} 模拟的响应数据
 */
export default function withdrawablePropAccountMock() {
  return {
    code: '0000',
    msg: 'SUCCESS',
    data: [
      {
        login: '729184',
        amount: 450,
        canReceiveProfitTime: '2024-01-01 00:00:00'
      },
      {
        login: '729185',
        amount: 680,
        canReceiveProfitTime: '2024-01-02 00:00:00'
      }
    ]
  }
}

// 生成响应数据
export const getMockResponse = () => {
  return withdrawablePropAccountMock()
}
