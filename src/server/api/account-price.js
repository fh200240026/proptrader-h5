import { apiAdapter } from '@/server/request/api-adapter'

// 获取账户价格数据
export const getAccountPriceDataApi = () => {
  return apiAdapter(
    `/ftmo/getAccountPrice`,
    {
      method: 'GET'
      // headers: {
      //   'Accept-Language': 'zh-CN'
      // }
    },
    {
      path: 'account-price.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response.data)
  }))
}
// 数据转换方法
const transformApiData = (data = []) => {
  try {
    if (!Array.isArray(data) || !data.length) {
      return {
        options: [],
        conditionsMap: {},
        homeData: []
      }
    }

    const options = data.map(item => ({
      value: item.balance,
      key: item.balance.toString(),
      price: item.price,
      discountRate: item.discountRate,
      originalPrice: item.originalPrice,
      promotions: item.promotions || null,
      selectState: item.selectState || 0,
      isAvailableCoupon: item.isAvailableCoupon || 0,
      isBuyOneGetOneCoupon: item.isBuyOneGetOneCoupon || 0
    }))

    const conditionsMap = data.reduce((acc, item) => {
      acc[item.balance] = [
        {
          title: 'Fees',
          type: 'fees',
          items: [
            {
              step: '01',
              title: 'Challenge Phase',
              originalPrice: item.originalPrice,
              value: `$${item.price}`,
              tag: item.isBuyOneGetOneCoupon ? 'Buy one Get one Free' : undefined
            },
            {
              step: '02',
              title: 'Evaluation Phase',
              value: 'Free'
            },
            {
              step: '03',
              title: 'Become An Prop Trader',
              value: 'Refundable'
            }
          ]
        },
        {
          title: 'Profit Target',
          type: 'profitTarget',
          items: [
            {
              step: '01',
              title: 'Challenge Phase',
              value: `$${item.stepOneProfitTarget}`
            },
            {
              step: '02',
              title: 'Evaluation Phase',
              value: `$${item.stepTwoProfitTarget}`
            },
            {
              step: '03',
              title: 'Become An Prop Trader',
              value: '-'
            }
          ]
        },
        {
          title: 'Max Daily Loss',
          type: 'maxDailyLoss',
          items: [
            {
              step: '01',
              title: 'Challenge Phase',
              value: `$${item.stepOneMaxDailyLoss}`
            },
            {
              step: '02',
              title: 'Evaluation Phase',
              value: `$${item.stepTwoMaxDailyLoss}`
            },
            {
              step: '03',
              title: 'Become An Prop Trader',
              value: `$${item.stepThreeMaxDailyLoss}`
            }
          ]
        },
        {
          title: 'Max Total Loss',
          type: 'maxTotalLoss',
          items: [
            {
              step: '01',
              title: 'Challenge Phase',
              value: `$${item.stepOneMaxLoss}`
            },
            {
              step: '02',
              title: 'Evaluation Phase',
              value: `$${item.stepTwoMaxLoss}`
            },
            {
              step: '03',
              title: 'Become An Prop Trader',
              value: `$${item.stepThreeMaxLoss}`
            }
          ]
        },
        {
          title: 'Min Trading Days',
          type: 'minTradingDays',
          items: [
            {
              step: '01',
              title: 'Challenge Phase',
              value: `${item.stepOneTradeDays}`
            },
            {
              step: '02',
              title: 'Evaluation Phase',
              value: `${item.stepTwoTradeDays}`
            },
            {
              step: '03',
              title: 'Become An Prop Trader',
              value: '-'
            }
          ]
        },
        {
          title: 'Total Trading Period',
          type: 'tradingPeriod',
          items: [
            {
              step: '01',
              title: 'Challenge Phase',
              value: 'Unlimited'
            },
            {
              step: '02',
              title: 'Evaluation Phase',
              value: 'Unlimited'
            },
            {
              step: '03',
              title: 'Become An Prop Trader',
              value: 'Unlimited'
            }
          ]
        }
      ]
      return acc
    }, {})

    return {
      options,
      conditionsMap,
      homeData: transformHomeApiData(data)
    }
  } catch (error) {
    console.error('Error transforming account price data:', error)
    return {
      options: [],
      conditionsMap: {},
      homeData: []
    }
  }
}

// 数据转换为主业需要的方法
const transformHomeApiData = (data = []) => {
  try {
    if (!Array.isArray(data) || !data.length) {
      return []
    }

    const conditionsMap = data.reduce((acc, item) => {
      acc[item.balance] = [
        {
          key: 1,
          title: 'Step 01',
          items: [
            {
              title: 'Fees',
              value: `$${item.price}`,
              originalPrice: item.originalPrice ? `$${item.originalPrice}` : '',
              tag: item.isBuyOneGetOneCoupon ? 'Buy one Get one Free' : undefined
            },
            {
              title: 'Profit Target',
              value: `$${item.stepOneProfitTarget}`
            },
            {
              title: 'Maximum Daily Loss',
              value: `$${item.stepOneMaxDailyLoss}`
            },
            {
              title: 'Maximum Total Loss',
              value: `$${item.stepOneMaxLoss}`
            },
            {
              title: 'Minimum Trading Days',
              value: `${item.stepOneTradeDays}`
            },
            {
              title: 'Total Trading Period',
              value: 'Unlimited'
            }
          ]
        },
        {
          key: 2,
          title: 'Step 02',
          items: [
            {
              title: 'Fees',
              value: 'Free'
            },
            {
              title: 'Profit Target',
              value: `$${item.stepTwoProfitTarget}`
            },
            {
              title: 'Maximum Daily Loss',
              value: `$${item.stepTwoMaxDailyLoss}`
            },
            {
              title: 'Maximum Total Loss',
              value: `$${item.stepTwoMaxLoss}`
            },
            {
              title: 'Minimum Trading Days',
              value: `${item.stepTwoTradeDays}`
            },
            {
              title: 'Total Trading Period',
              value: 'Unlimited'
            }
          ]
        },
        {
          key: 3,
          title: 'Step 03',
          items: [
            {
              title: 'Fees',
              value: 'Refundable'
            },
            {
              title: 'Profit Target',
              value: '-'
            },
            {
              title: 'Maximum Daily Loss',
              value: `$${item.stepThreeMaxDailyLoss}`
            },
            {
              title: 'Maximum Total Loss',
              value: `$${item.stepThreeMaxLoss}`
            },
            {
              title: 'Minimum Trading Days',
              value: '-'
            },
            {
              title: 'Total Trading Period',
              value: 'Unlimited'
            }
          ]
        }
      ]
      return acc
    }, {})

    return conditionsMap || []
  } catch (error) {
    console.error('Error transforming account price data:', error)
    return []
  }
}
