export function getMockResponse() {
  return {
    code: '0000',
    msg: 'SUCCESS',
    data: {
      billingCount: 1,
      list: [
        {
          login: '727331',
          balance: 5000,
          expiredDateStr: '2024-12-31',
          taskState: 'Failed',
          taskStateStr: 'Failed',
          type: 'normal',
          typeStr: '',
          showState: '1',
          shareState: '0',
          step: 1
        },
        {
          login: '727331',
          balance: 5000,
          expiredDateStr: '2024-12-31',
          taskState: 'OnGoing',
          taskStateStr: 'OnGoing',
          type: 'normal',
          typeStr: '',
          showState: '1',
          shareState: '0',
          step: 2
        }
      ]
    }
  }
}
