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
    title: 'Become An Prop Trader',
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
    title: 'Become An Prop Trader',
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
  { amount: 5000, tag: 'Buy one Get one Free' },
  { amount: 10000 },
  { amount: 25000 },
  { amount: 50000 },
  { amount: 100000 },
  { amount: 200000 }
]

// 生成完整的响应数据
export const getMockResponse = () => ({
  code: '0000',
  msg: 'SUCCESS',
  data: {
    balanceOptions,
    conditionsMap: tradingConditionsMap
  }
})
