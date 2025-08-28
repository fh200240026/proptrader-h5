export default {
  '/ftmo/accountListV2': function (req) {
    return {
      code: '0000',
      msg: 'SUCCESS',
      data: [
        {
          step1Login: '727331',
          step2Login: '727332',
          step3Login: '727333',
          balance: 100000,
          challengeType: 2, // 两步挑战
          step: 1,
          taskState: 1, // ONGOING
          type: 1, // PROP_TRADER
          isCanReset: 1, // 不可复活（用户修改了条件：0=可复活，1=不可复活）
          resetAccount: 1, // 复活账户（0：非复活账户，1：是复活账户）
          resetPrice: 0,
          resetPriceRate: 0,
          ftmoChallengeOrderId: 123456,
          // 第一步数据
          step1Target: 10000,
          step1MaxDailyLoss: 4000,
          step1MaxLoss: 6000,
          step1MinTradeDays: 4,
          step1TargetRate: 0.1,
          step1MaxDailyLossRate: 0.04,
          step1MaxLossRate: 0.06,
          // 第二步数据
          step2Target: 5000,
          step2MaxDailyLoss: 4000,
          step2MaxLoss: 6000,
          step2MinTradeDays: 0,
          step2TargetRate: 0.05,
          step2MaxDailyLossRate: 0.04,
          step2MaxLossRate: 0.06,
          // 第三步数据
          step3MaxDailyLoss: 4000,
          step3MaxLoss: 6000,
          step3MaxDailyLossRate: 0.04,
          step3MaxLossRate: 0.06
        },
        {
          step1Login: '827331',
          step2Login: '',
          step3Login: '',
          balance: 50000,
          challengeType: 1, // 一步挑战
          step: 1,
          taskState: 0, // FAILED
          type: 1, // PROP_TRADER
          isCanReset: 0, // 可以复活（用户修改了条件）
          resetAccount: 0, // 复活账户（0：非复活账户，1：是复活账户）
          resetPrice: 12.88,
          resetPriceRate: 0.8, // 80%折扣率
          ftmoChallengeOrderId: 123457,
          // 第一步数据
          step1Target: 5000,
          step1MaxDailyLoss: 2000,
          step1MaxLoss: 3000,
          step1MinTradeDays: 4,
          step1TargetRate: 0.1,
          step1MaxDailyLossRate: 0.04,
          step1MaxLossRate: 0.06,
          // 第三步数据
          step3MaxDailyLoss: 2000,
          step3MaxLoss: 3000,
          step3MaxDailyLossRate: 0.04,
          step3MaxLossRate: 0.06
        },
        {
          step1Login: '927331',
          step2Login: '927332',
          step3Login: '',
          balance: 200000,
          challengeType: 2, // 两步挑战
          step: 2,
          taskState: 0, // FAILED
          type: 1, // PROP_TRADER
          isCanReset: 0, // 可以复活（用户修改了条件）
          resetAccount: 1, // 复活账户（0：非复活账户，1：是复活账户）
          resetPrice: 25.76,
          resetPriceRate: 1.15, // 115%折扣率(即需要支付原价的115%)
          ftmoChallengeOrderId: 123458,
          // 第一步数据
          step1Target: 20000,
          step1MaxDailyLoss: 8000,
          step1MaxLoss: 12000,
          step1MinTradeDays: 4,
          step1TargetRate: 0.1,
          step1MaxDailyLossRate: 0.04,
          step1MaxLossRate: 0.06,
          // 第二步数据
          step2Target: 10000,
          step2MaxDailyLoss: 8000,
          step2MaxLoss: 12000,
          step2MinTradeDays: 0,
          step2TargetRate: 0.05,
          step2MaxDailyLossRate: 0.04,
          step2MaxLossRate: 0.06,
          // 第三步数据
          step3MaxDailyLoss: 8000,
          step3MaxLoss: 12000,
          step3MaxDailyLossRate: 0.04,
          step3MaxLossRate: 0.06
        }
      ]
    }
  }
}
