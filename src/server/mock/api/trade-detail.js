export function getMockResponse() {
  return {
    code: '0000',
    msg: 'SUCCESS',
    data: {
      stepOneLogin: '727739',
      stepTwoLogin: '',
      stepThreeLogin: '',
      currentLogin: '727739',
      step: 1,
      stepStr: 'Challenge Phase',
      currentResults: [
        {
          ticket: '12345',
          tradeNum: 2,
          time: '2024-01-10 10:00:00',
          balance: 4999.05
        }
      ],
      todayResults: {
        todayPermittedLoss: 250,
        maxPermittedLoss: 499.95,
        todayProfit: 0
      },
      profitTarget: 499.95,
      maxLoss: 499.95,
      taskState: '取消',
      status: 'Canceled',
      start: '2024-10-04',
      end: '',
      accountSize: 4999.05,
      accountType: 'VBS Basic',
      platform: 'MT5',
      lastUpdateTime: '2024-11-05 06:00:33',
      consistencyScore: 85,
      objectives: {
        tradeDays: 4,
        tradeDaysResult: 5.71,
        tradeDaysSummary: true,
        maxDailyLossAmount: 499.95,
        maxDailyLossAmountResult: 0,
        maxDailyLossAmountSummary: true,
        maxLossAmount: 499.95,
        maxLossAmountResult: 0,
        maxLossAmountSummary: true,
        profitTarget: 499.95,
        profitTargetResult: 0,
        profitTargetSummary: false
      },
      statistics: {
        equity: 4999.05,
        averageProfit: 0,
        balance: 4999.05,
        averageLoss: 0,
        tradeTimes: 0,
        averageRRR: 0,
        lots: 0,
        expectancy: 0,
        winRate: 0,
        profitFactor: 0,
        sharpeRatio: 0
      },
      dailySummary: [
        {
          date: '2024-10-04',
          trades: 2,
          lots: 0.02,
          result: -0.12
        }
      ],
      profitsAvailable: 0,
      minutesRemaining: 0,
      type: '付费账户',
      typeStr: 'VBS Basic'
    }
  }
}
