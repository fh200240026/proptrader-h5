import Mock from 'mockjs'

const Random = Mock.Random

// 生成费用配置
const generateFees = (basePrice, baseDiscount) => [
  {
    step: 1,
    title: 'Challenge Phase',
    price: basePrice,
    discountPrice: baseDiscount,
    tag: 'Buy one Get one Free'
  },
  {
    step: 2,
    title: 'Evaluation Phase',
    value: 'Free'
  },
  {
    step: 3,
    title: 'Become a Prop Trader',
    value: 'Refundable'
  }
]

// 生成利润目标配置
const generateProfitTarget = baseAmount => [
  {
    step: 1,
    title: 'Challenge Phase',
    value: `$${baseAmount}`
  },
  {
    step: 2,
    title: 'Evaluation Phase',
    value: `$${baseAmount}`
  },
  {
    step: 3,
    title: 'Become a Prop Trader',
    value: `$${baseAmount}`
  }
]

// 生成最大亏损配置
const generateMaxDailyLoss = baseAmount => [
  {
    step: 1,
    title: 'Challenge Phase',
    value: `-$${baseAmount}`
  }
]

// 预定义的配置数据
const tradingConditionsMap = {
  5000: {
    fees: generateFees(48, 33.6),
    profitTarget: generateProfitTarget(500),
    maxDailyLoss: generateMaxDailyLoss(250)
  },
  10000: {
    fees: generateFees(97, 67.9),
    profitTarget: generateProfitTarget(1000),
    maxDailyLoss: generateMaxDailyLoss(500)
  },
  25000: {
    fees: generateFees(207, 144.9),
    profitTarget: generateProfitTarget(2500),
    maxDailyLoss: generateMaxDailyLoss(1250)
  },
  50000: {
    fees: generateFees(387, 270.9),
    profitTarget: generateProfitTarget(5000),
    maxDailyLoss: generateMaxDailyLoss(2500)
  },
  100000: {
    fees: generateFees(687, 480.9),
    profitTarget: generateProfitTarget(10000),
    maxDailyLoss: generateMaxDailyLoss(5000)
  },
  200000: {
    fees: generateFees(1187, 830.9),
    profitTarget: generateProfitTarget(20000),
    maxDailyLoss: generateMaxDailyLoss(10000)
  }
}

// 生成余额选项
const balanceOptions = [
  { amount: 1000 },
  { amount: 2000 },
  { amount: 5000, tag: 'Buy one Get one Free' },
  { amount: 10000 },
  { amount: 25000 },
  { amount: 50000 },
  { amount: 100000 },
  { amount: 200000 }
]

// 弹窗文本内容配置
const dialogContents = {
  fees: {
    title: 'Fees',
    message:
      'The fee is reimbursed to you with the first reward when you become a V Prop TraderTrader.'
  },
  profitTarget: {
    title: 'Profit Target',
    message:
      'The Profit Target in anV Prop TraderChallenge is set to 10% of the initial balance and 5% in the Verification. A profit target means that a trader reaches a profit in the sum of closed positions on the assigned trading account anytime within the unlimited Trading Period. Also, please note that in order to proceed to the next phase, all positions must be closed.'
  },
  maxDailyLoss: {
    title: 'Maximum Daily Loss',
    message:
      'This rule can also be called "trader\'s daily stop-loss". According to our rules, this is set to 5% from the initial account balance. The total daily gain/loss must be calculated by the ICE(ST) = Central European (Summer) Time), the result of all closed positions in sum with the currently open floating P/Ls (profits/losses) must not hit the determined daily loss limit.'
  },
  maxTotalLoss: {
    title: 'Maximum Total Loss',
    message:
      'This rule can also be called "account stop-loss". The equity of the trading account must not, at any moment during the account duration, decline below 90% of the initial account balance. For anV Prop TraderChallenge with a balance of $100,000, it means that the account lowest possible equity can be $90,000. Again, this is a sum of both closed and floating P/Ls.'
  },
  minTradingDays: {
    title: 'Minimum Trading Days',
    message:
      'To meet this objective, you must trade for at least 4 days during the current duration cycle. At least one position must be opened on each of these days. A trading day is defined as a day when at least one trade was executed. If a trade spans multiple days, only the day when the trade was executed is considered to be the trading day.'
  },
  totalTradingPeriod: {
    title: 'Total Trading Period',
    message:
      "Peace of mind is absolutely crucial in order to be able to fully focus on your trading performance. We don't want to put our traders under unnecessary pressure and therefore, the Trading Period is completely unlimited. With VEBSON, you can take as much time as you need to reach your Profit Target."
  }
}

// 生成完整的响应数据
export const getMockResponse = () => ({
  code: '0000',
  msg: 'SUCCESS',
  data: {
    balanceOptions,
    conditionsMap: tradingConditionsMap,
    dialogContents
  }
})
