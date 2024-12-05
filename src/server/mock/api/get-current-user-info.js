import defaultAvatar from '@images/avatar.png'

// 模拟获取当前登录用户信息的响应
export const getMockResponse = () => {
  return {
    code: '0000',
    msg: 'SUCCESS',
    data: {
      userName: 'Landon',
      avatar: defaultAvatar,
      type: '客户',
      walletBalance: 30.65,
      bonusBalance: 0,
      infoCompleteProgress: 3,
      rebateAccount: null,
      balance: 0,
      forexPips: 0,
      indicesPips: 0,
      stockPips: 0,
      goldPips: 0,
      showCashback: false,
      transferState: true,
      pamState: 'NO',
      country: 1,
      ftmoState: true,
      netDepositState: true,
      ibType: 0,
      bonusRate: 0,
      showIbIntroduce: false
    }
  }
}
