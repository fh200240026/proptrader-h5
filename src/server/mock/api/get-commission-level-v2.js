/**
 * 获取佣金等级V2 mock
 */

export function getMockResponse() {
  return {
    code: '0000',
    msg: 'SUCCESS',
    data: {
      thisMonthLevel: 'Bronze',
      nextMonthLevel: 'Silver'
    }
  }
}
