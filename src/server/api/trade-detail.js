import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'

// 获取交易详情数据
export const getTradeDetailApi = login => {
  return apiAdapter(
    `/${API_PREFIX}/tradeDetail`,
    {
      method: 'GET',
      params: { login }
    },
    {
      path: 'trade-detail.js',
      delay: 300,
      params: { login }
    }
  ).then(response => ({
    data: transformApiData(response.data)
  }))
}

// 数据转换方法
const transformApiData = (data = {}) => {
  try {
    const {
      stepOneLogin = '',
      stepTwoLogin = '',
      stepThreeLogin = '',
      currentLogin = '',
      step = 0,
      stepStr = '',
      currentResults = [],
      todayResults = {},
      profitTarget = 0,
      maxLoss = 0,
      taskState = '',
      status = '',
      start = '',
      end = '',
      accountSize = 0,
      accountType = '',
      platform = '',
      lastUpdateTime = '',
      consistencyScore = 0,
      objectives = {},
      statistics = {},
      accountFeatures = {},
      dailySummary = [],
      profitsAvailable = 0,
      minutesRemaining = 0,
      type = '',
      typeStr = '',
      challengeType = 0,
      ftmoChallengeOrderId,
      // 即时挑战的支付条件
      payoutRequirement = {}
    } = data

    return {
      stepOneLogin,
      stepTwoLogin,
      stepThreeLogin,
      currentLogin,
      step,
      stepStr,
      currentResults: currentResults.map(item => ({
        ticket: item.ticket || '',
        tradeNum: item.tradeNum || 0,
        time: item.time || '',
        balance: item.balance || 0
      })),
      todayResults: {
        todayPermittedLoss: todayResults?.todayPermittedLoss || 0,
        maxPermittedLoss: todayResults?.maxPermittedLoss || 0,
        todayProfit: todayResults?.todayProfit || 0
      },
      profitTarget,
      maxLoss,
      taskState,
      status,
      start,
      end,
      accountSize,
      accountType,
      platform,
      lastUpdateTime,
      consistencyScore,
      objectives: {
        tradeDays: objectives?.tradeDays || 0,
        tradeDaysResult: objectives?.tradeDaysResult || 0,
        tradeDaysSummary: objectives?.tradeDaysSummary || false,
        maxDailyLossAmount: objectives?.maxDailyLossAmount || 0,
        maxDailyLossAmountResult: objectives?.maxDailyLossAmountResult || 0,
        maxDailyLossAmountSummary: objectives?.maxDailyLossAmountSummary || false,
        maxLossAmount: objectives?.maxLossAmount || 0,
        maxLossAmountResult: objectives?.maxLossAmountResult || 0,
        maxLossAmountSummary: objectives?.maxLossAmountSummary || false,
        profitTarget: objectives?.profitTarget || 0,
        profitTargetResult: objectives?.profitTargetResult || 0,
        profitTargetSummary: objectives?.profitTargetSummary || false,
        floatingPnL: objectives?.floatingPnL || 0,
        floatingPnLResult: objectives?.floatingPnLResult || 0,
        floatingPnLSummary: objectives?.floatingPnLSummary || false
      },
      accountFeatures: {
        allowNewsTimeTrade: accountFeatures?.allowNewsTimeTrade || false,
        newsTimeTradeSummary: accountFeatures?.newsTimeTradeSummary || false,
        allowWeekendTrade: accountFeatures?.allowWeekendTrade || false,
        weekendTradeSummary: accountFeatures?.weekendTradeSummary || false,
        allowOverNightTrade: accountFeatures?.allowOverNightTrade || false,
        overNightTradeSummary: accountFeatures?.overNightTradeSummary || false
      },
      // 支付条件数据 - 优先使用payoutRequirement字段的数据
      payoutConditions: {
        consistencyScore: payoutRequirement?.consistencyScore || 15,
        consistencyResult:
          payoutRequirement?.consistencyResult !== undefined
            ? `${payoutRequirement.consistencyResult}%`
            : '0%',
        consistencySummary: payoutRequirement?.consistencySummary || false,
        safetyCushion: payoutRequirement?.safetyCushion || 3,
        safetyCushionResult:
          payoutRequirement?.safetyCushionResult !== undefined
            ? `${payoutRequirement.safetyCushionResult}%`
            : '0%',
        safetyCushionSummary: payoutRequirement?.safetyCushionSummary || false,
        maxLossOverMaxProfit:
          payoutRequirement?.maxLossOverMaxProfit !== undefined
            ? payoutRequirement.maxLossOverMaxProfit
            : true
      },
      statistics: {
        equity: statistics?.equity || 0,
        averageProfit: statistics?.averageProfit || 0,
        balance: statistics?.balance || 0,
        averageLoss: statistics?.averageLoss || 0,
        tradeTimes: statistics?.tradeTimes || 0,
        averageRRR: statistics?.averageRRR || 0,
        lots: statistics?.lots || 0,
        expectancy: statistics?.expectancy || 0,
        winRate: statistics?.winRate || 0,
        profitFactor: statistics?.profitFactor || 0,
        sharpeRatio: statistics?.sharpeRatio || 0
      },
      dailySummary: dailySummary.map(item => ({
        date: item?.date || '',
        trades: item?.trades || 0,
        lots: item?.lots || 0,
        result: item?.result || 0
      })),
      profitsAvailable,
      minutesRemaining,
      type,
      typeStr,
      challengeType,
      ftmoChallengeOrderId
    }
  } catch (error) {
    console.error('Error transforming trade detail data:', error)
    return {}
  }
}
