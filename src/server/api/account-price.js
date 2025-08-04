import { apiAdapter } from '@/server/request/api-adapter'
import { t } from '@/plugins/i18n'
import { API_PREFIX } from '@/config'
// 获取账户价格数据
export const getAccountPriceDataApi = (params = {}) => {
  // 构建请求参数，只包含必要的参数
  const requestParams = {
    challengeType: params.challengeType || 0,
    version: 'V0525'
  }

  // 只有当ftmoChallengeOrderId存在且有值时，才添加到请求参数中
  if (params.ftmoChallengeOrderId) {
    requestParams.ftmoChallengeOrderId = params.ftmoChallengeOrderId
  }

  // 添加其他参数
  Object.keys(params).forEach(key => {
    if (key !== 'challengeType' && key !== 'ftmoChallengeOrderId') {
      requestParams[key] = params[key]
    }
  })

  return apiAdapter(
    `/${API_PREFIX}/getAccountPrice`,
    {
      method: 'GET',
      params: requestParams
    },
    {
      path: 'account-price.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response.data, params)
  }))
}
// 数据转换方法
const transformApiData = (data = [], params = {}) => {
  try {
    if (!Array.isArray(data) || !data.length) {
      return {
        options: [],
        conditionsMap: {},
        homeData: []
      }
    }

    const options = data.map(item => ({
      ...item,
      value: item.balance,
      key: item.balance.toString(),
      price: item.price,
      firstStepPrice: item.firstStepPrice,
      secondStepPrice: item.secondStepPrice,
      discountRate: item.discountRate,
      originalPrice: item.originalPrice,
      promotions: item.promotions || null,
      selectState: item.selectState || 0,
      isAvailableCoupon: item.isAvailableCoupon || 0,
      isBuyOneGetOneCoupon: item.isBuyOneGetOneCoupon || 0,
      challengeType: item.challengeType,
      accountType: item.accountType
    }))

    const conditionsMap = data.reduce((acc, item) => {
      acc[item.balance] = [
        {
          title: t('ACCOUNT_PRICE.TITLES.FEES'),
          type: 'fees',
          items: [
            {
              step: '01',
              title: t('ACCOUNT_PRICE.PHASES.CHALLENGE'),
              originalPrice: item.originalPrice,
              value: `$${item.price}`,
              tag: item.isBuyOneGetOneCoupon
                ? t('ACCOUNT_PRICE.TAGS.BUY_ONE_GET_ONE_FREE')
                : undefined
            },
            {
              step: '02',
              title: t('ACCOUNT_PRICE.PHASES.EVALUATION'),
              value: t('ACCOUNT_PRICE.VALUES.FREE')
            },
            {
              step: '03',
              title: t('ACCOUNT_PRICE.PHASES.BECOME_TRADER'),
              value: t('ACCOUNT_PRICE.VALUES.REFUNDABLE')
            }
          ]
        },
        {
          title: t('ACCOUNT_PRICE.TITLES.PROFIT_TARGET'),
          type: 'profitTarget',
          items: [
            {
              step: '01',
              title: t('ACCOUNT_PRICE.PHASES.CHALLENGE'),
              value: `$${item.stepOneProfitTarget}`
            },
            {
              step: '02',
              title: t('ACCOUNT_PRICE.PHASES.EVALUATION'),
              value: `$${item.stepTwoProfitTarget}`
            },
            {
              step: '03',
              title: t('ACCOUNT_PRICE.PHASES.BECOME_TRADER'),
              value: t('ACCOUNT_PRICE.VALUES.NOT_APPLICABLE')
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
              title: 'Become a Prop Trader',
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
              title: 'Become a Prop Trader',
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
              title: 'Become a Prop Trader',
              value: '/'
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
              value: t('ACCOUNT_PRICE.VALUES.UNLIMITED')
            },
            {
              step: '02',
              title: 'Evaluation Phase',
              value: t('ACCOUNT_PRICE.VALUES.UNLIMITED')
            },
            {
              step: '03',
              title: 'Become a Prop Trader',
              value: t('ACCOUNT_PRICE.VALUES.UNLIMITED')
            }
          ]
        }
      ]
      return acc
    }, {})

    return {
      options,
      conditionsMap,
      homeData: transformHomeApiData(data, params)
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
const transformHomeApiData = (data = [], params = {}) => {
  try {
    if (!Array.isArray(data) || !data.length) {
      return []
    }

    const conditionsMap = data.reduce((acc, item) => {
      // 根据challengeType返回不同的数据结构
      if (params.challengeType === 3) {
        // instant挑战只需要一个步骤
        acc[item.balance] = [
          {
            key: 1,
            title: t('ACCOUNT_PRICE.STEP.STEP_01'),
            items: [
              {
                title: t('ACCOUNT_PRICE.TITLES.FEES'),
                value: `$${item.price}`,
                originalPrice: item.originalPrice ? `$${item.originalPrice}` : '',
                tag: item.isBuyOneGetOneCoupon
                  ? t('ACCOUNT_PRICE.TAGS.BUY_ONE_GET_ONE_FREE')
                  : undefined
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS'),
                value: `$${item.stepThreeMaxDailyLoss || item.stepOneMaxDailyLoss}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS'),
                value: `$${item.stepThreeMaxLoss || item.stepOneMaxLoss}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MIN_TRADING_DAYS'),
                value: '7'
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.CONSISTENCY_REWARDS'),
                value: '15%'
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.REWARD_CYCLES'),
                value: t('ACCOUNT_PRICE.VALUES.BI_WEEKLY', { percent: '95%' })
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.TRADING_PERIOD'),
                value: t('ACCOUNT_PRICE.VALUES.UNLIMITED')
              }
            ]
          }
        ]
      } else if (params.challengeType === 1) {
        // 一阶段挑战只需要两个步骤
        acc[item.balance] = [
          {
            key: 1,
            title: t('ACCOUNT_PRICE.STEP.STEP_01'),
            items: [
              {
                title: t('ACCOUNT_PRICE.TITLES.FEES'),
                value: `$${item.price}`,
                originalPrice: item.originalPrice ? `$${item.originalPrice}` : '',
                tag: item.isBuyOneGetOneCoupon
                  ? t('ACCOUNT_PRICE.TAGS.BUY_ONE_GET_ONE_FREE')
                  : undefined
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.PROFIT_TARGET'),
                value: `$${item.stepOneProfitTarget}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS'),
                value: `$${item.stepOneMaxDailyLoss}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS'),
                value: `$${item.stepOneMaxLoss}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MIN_TRADING_DAYS'),
                value: `${item.stepOneTradeDays}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.TRADING_PERIOD'),
                value: t('ACCOUNT_PRICE.VALUES.UNLIMITED')
              }
            ]
          },
          {
            key: 2,
            title: t('ACCOUNT_PRICE.STEP.STEP_02'),
            items: [
              {
                title: t('ACCOUNT_PRICE.TITLES.FEES'),
                value: t('ACCOUNT_PRICE.VALUES.REFUNDABLE')
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.PROFIT_TARGET'),
                value: '/'
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS'),
                value: `$${item.stepThreeMaxDailyLoss}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS'),
                value: `$${item.stepThreeMaxLoss}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MIN_TRADING_DAYS'),
                value: '/'
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.REWARD_CYCLES'),
                value: t('ACCOUNT_PRICE.VALUES.BI_WEEKLY', { percent: '80%' })
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.TRADING_PERIOD'),
                value: t('ACCOUNT_PRICE.VALUES.UNLIMITED')
              }
            ]
          }
        ]
      } else if (params.challengeType === 4) {
        // climber挑战需要三个步骤，与两阶段类似，但前两步分开收费
        acc[item.balance] = [
          {
            key: 1,
            title: t('ACCOUNT_PRICE.STEP.STEP_01'),
            items: [
              {
                title: t('ACCOUNT_PRICE.TITLES.FEES'),
                value: `$${item.firstStepPrice || item.price}`,
                originalPrice: item.originalPrice ? `$${item.originalPrice}` : '',
                tag: item.isBuyOneGetOneCoupon
                  ? t('ACCOUNT_PRICE.TAGS.BUY_ONE_GET_ONE_FREE')
                  : undefined
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.PROFIT_TARGET'),
                value: `$${item.stepOneProfitTarget}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS'),
                value: `$${item.stepOneMaxDailyLoss}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS'),
                value: `$${item.stepOneMaxLoss}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MIN_TRADING_DAYS'),
                value: `${item.stepOneTradeDays}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.TRADING_PERIOD'),
                value: t('ACCOUNT_PRICE.VALUES.UNLIMITED')
              }
            ]
          },
          {
            key: 2,
            title: t('ACCOUNT_PRICE.STEP.STEP_02'),
            items: [
              {
                title: t('ACCOUNT_PRICE.TITLES.FEES'),
                value: `$${item.secondStepPrice || item.price}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.PROFIT_TARGET'),
                value: `$${item.stepTwoProfitTarget}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS'),
                value: `$${item.stepTwoMaxDailyLoss}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS'),
                value: `$${item.stepTwoMaxLoss}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MIN_TRADING_DAYS'),
                value: `${item.stepTwoTradeDays}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.TRADING_PERIOD'),
                value: t('ACCOUNT_PRICE.VALUES.UNLIMITED')
              }
            ]
          },
          {
            key: 3,
            title: t('ACCOUNT_PRICE.STEP.STEP_03'),
            items: [
              {
                title: t('ACCOUNT_PRICE.TITLES.FEES'),
                value: t('ACCOUNT_PRICE.VALUES.REFUNDABLE')
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.PROFIT_TARGET'),
                value: '/'
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS'),
                value: `$${item.stepThreeMaxDailyLoss}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS'),
                value: `$${item.stepThreeMaxLoss}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MIN_TRADING_DAYS'),
                value: '/'
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.REWARD_CYCLES'),
                value: t('ACCOUNT_PRICE.VALUES.BI_WEEKLY', { percent: '80%' })
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.TRADING_PERIOD'),
                value: t('ACCOUNT_PRICE.VALUES.UNLIMITED')
              }
            ]
          }
        ]
      } else {
        // 两阶段挑战保持原有的三个步骤
        acc[item.balance] = [
          {
            key: 1,
            title: t('ACCOUNT_PRICE.STEP.STEP_01'),
            items: [
              {
                title: t('ACCOUNT_PRICE.TITLES.FEES'),
                value: `$${item.price}`,
                originalPrice: item.originalPrice ? `$${item.originalPrice}` : '',
                tag: item.isBuyOneGetOneCoupon
                  ? t('ACCOUNT_PRICE.TAGS.BUY_ONE_GET_ONE_FREE')
                  : undefined
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.PROFIT_TARGET'),
                value: `$${item.stepOneProfitTarget}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS'),
                value: `$${item.stepOneMaxDailyLoss}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS'),
                value: `$${item.stepOneMaxLoss}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MIN_TRADING_DAYS'),
                value: `${item.stepOneTradeDays}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.TRADING_PERIOD'),
                value: t('ACCOUNT_PRICE.VALUES.UNLIMITED')
              }
            ]
          },
          {
            key: 2,
            title: t('ACCOUNT_PRICE.STEP.STEP_02'),
            items: [
              {
                title: t('ACCOUNT_PRICE.TITLES.FEES'),
                value: t('ACCOUNT_PRICE.VALUES.FREE')
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.PROFIT_TARGET'),
                value: `$${item.stepTwoProfitTarget}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS'),
                value: `$${item.stepTwoMaxDailyLoss}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS'),
                value: `$${item.stepTwoMaxLoss}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MIN_TRADING_DAYS'),
                value: `${item.stepTwoTradeDays}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.TRADING_PERIOD'),
                value: t('ACCOUNT_PRICE.VALUES.UNLIMITED')
              }
            ]
          },
          {
            key: 3,
            title: t('ACCOUNT_PRICE.STEP.STEP_03'),
            items: [
              {
                title: t('ACCOUNT_PRICE.TITLES.FEES'),
                value: t('ACCOUNT_PRICE.VALUES.REFUNDABLE')
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.PROFIT_TARGET'),
                value: '/'
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS'),
                value: `$${item.stepThreeMaxDailyLoss}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS'),
                value: `$${item.stepThreeMaxLoss}`
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.MIN_TRADING_DAYS'),
                value: '/'
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.REWARD_CYCLES'),
                value: t('ACCOUNT_PRICE.VALUES.BI_WEEKLY', { percent: '80%' })
              },
              {
                title: t('ACCOUNT_PRICE.TITLES.TRADING_PERIOD'),
                value: t('ACCOUNT_PRICE.VALUES.UNLIMITED')
              }
            ]
          }
        ]
      }
      return acc
    }, {})

    return conditionsMap || []
  } catch (error) {
    console.error('Error transforming account price data:', error)
    return []
  }
}
