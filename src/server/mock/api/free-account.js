export function getMockResponse() {
  return {
    code: '0000',
    msg: 'SUCCESS',
    data: {
      giveTimeList: [
        {
          timeCode: '1',
          timePoint: '10:00-11:00',
          accountBalance: 500,
          remainNum: 0,
          giveState: 2 // 已关闭(Closed)
        },
        {
          timeCode: '2',
          timePoint: '14:00-15:00',
          accountBalance: 500,
          remainNum: 0,
          giveState: 3 // 已领光(Sold Out)
        },
        {
          timeCode: '3',
          timePoint: '20:00-21:00',
          accountBalance: 500,
          remainNum: 300,
          giveState: 1 // 未开始(Not started)
        }
      ],
      userGiveState: 0, // 0: 可领取(UnReceived), 1: 已领取(Received)
      accountBalance: 500,
      countDownSeconds: 3600 // 倒计时1小时
    }
  }
}
