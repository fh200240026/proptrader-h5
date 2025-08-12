import { ROUTES } from '@/constants/routes'
import commonRoutes from './common-router'

// 导入PC端和共用组件
import Home from '@/pc/views/home/index.vue'
import HomeMain from '@/pc/views/home/main/index.vue'
import FAQ from '@/pc/views/faq/index.vue'
import FAQPC from '@/pc/views/faq/main/index.vue'
import Trading from '@/pc/views/trading/index.vue'
import Affiliate from '@/pc/views/affiliate/index.vue'
import AffiliateMain from '@/pc/views/affiliate/main/index.vue'
import AboutUs from '@/pc/views/about-us/index.vue'
// import TradingSymbol from '@/pc/views/trading/symbol/index.vue'
// import EconomicCalendar from '@/pc/views/trading/economicCalendar/index.vue'
// const TradingLeaderboard = () => import('@/pc/views/trading_old/leaderboard/index.vue')

import PropTrader from '@/pc/views/prop-trader/index.vue'
import Promotions from '@/pc/views/promotions/index.vue'
import PromotionsMain from '@/pc/views/promotions/main/index.vue'
const PropTraderAccountsOverview = () =>
  import('@/pc/views/prop-trader/accounts-overview/index.vue')
const PropTraderHome = () => import('@/pc/views/prop-trader/home/index.vue')
const PropTraderAccountDetail = () =>
  import('@/pc/views/prop-trader/accounts-overview/detail/index.vue')

const PropTraderCoupon = () => import('@/pc/views/prop-trader/coupon/index.vue')
const PropTraderLeaderboard = () => import('@/pc/views/prop-trader/leaderboard/index.vue')
const PropTraderBilling = () => import('@/pc/views/prop-trader/billing/index.vue')
const PropTraderPayOut = () => import('@/pc/views/prop-trader/pay-out/index.vue')
const RequestPayout = () => import('@/pc/views/prop-trader/pay-out/request/index.vue')
const PropTraderAddChallenge = () => import('@/pc/views/prop-trader/add-challenge/index.vue')
const PropTraderInfo = () => import('@/pc/views/prop-trader/info/index.vue')
const PropTraderPayOrder = () => import('@/pc/views/prop-trader/pay-order/index.vue')
const PCOriginIframe = () => import('@/pc/views/origin-iframe/index.vue')
const PropTraderContactUs = () => import('@/pc/views/prop-trader/support/contact/index.vue')
const PropTraderMyTickets = () => import('@/pc/views/prop-trader/support/ticket/index.vue')
const Terms = () => import('@/pc/views/terms/index.vue')
const PropTraderAffiliate = () => import('@/pc/views/prop-trader/affiliate/index.vue')
const TrustpilotTest = () => import('@/views/test/TrustpilotTest.vue')
const Free1k = () => import('@/pc/views/home/free1k/free1k.vue')
const FundDeposit = () => import('@/pc/views/prop-trader/fund/deposit/index.vue')
const FundWithdraw = () => import('@/pc/views/prop-trader/fund/withdraw/index.vue')
const FundTransaction = () => import('@/pc/views/prop-trader/fund/transaction/index.vue')

const News = () => import('@/pc/views/news/index.vue')
const NewsDetail = () => import('@/pc/views/news/detail/index.vue')

// PC端的路由配置
export const pcNestedRoutes = [
  {
    path: '/',
    name: ROUTES.ROOT,
    redirect: '/home/main',
    children: [
      ...commonRoutes,
      {
        path: '/home',
        name: ROUTES.PC.HOME,
        redirect: '/home/main',
        component: Home,
        meta: {
          keepAlive: false,
          themeColor: '#03242a'
        },
        children: [
          {
            path: 'main',
            name: ROUTES.PC.HOME_MAIN,
            component: HomeMain,
            meta: {
              keepAlive: false
            }
          },
          {
            path: 'free1k',
            name: ROUTES.FREE1K,
            component: Free1k
          }
        ]
      },
      {
        path: '/promotions',
        name: ROUTES.PC.PROMOTIONS,
        component: Promotions,
        redirect: '/promotions/main',
        meta: {
          keepAlive: false,
          themeColor: '#000'
        },
        children: [
          {
            path: 'main',
            name: ROUTES.PC.PROMOTIONS_MAIN,
            component: PromotionsMain,
            meta: {
              keepAlive: false
            }
          },
          {
            path: 'detail/:id',
            name: ROUTES.PROMOTION_DETAIL,
            component: () => import('@/pc/views/promotions/detail/index.vue'),
            meta: {
              keepAlive: false,
              themeColor: '#000'
            }
          }
        ]
      },
      // {
      //   path: '/home',
      //   name: ROUTES.PC.HOME,
      //   component: Home,
      //   redirect: '/home/main',
      //   meta: {
      //     keepAlive: true,
      //     themeColor: '#03242a'
      //   },
      //   children: [
      //     {
      //       path: 'main',
      //       name: ROUTES.PC.HOME_MAIN,
      //       component: HomeMain,
      //       meta: {
      //         keepAlive: true,
      //         themeColor: '#003640'
      //       }
      //     },
      //     {
      //       path: 'terms',
      //       name: ROUTES.TERMS,
      //       redirect: '/terms',
      //       component: TermsOfUse
      //     },
      //     {
      //       path: 'free1k',
      //       name: ROUTES.FREE1K,
      //       component: Free1k
      //     }
      //   ]
      // },
      {
        path: '/faq',
        name: ROUTES.PC.FAQ,
        component: FAQ,
        redirect: '/faq/main',
        meta: {
          keepAlive: true,
          themeColor: '#03242a'
        },
        children: [
          {
            path: 'main',
            name: ROUTES.PC.FAQ_MAIN,
            component: FAQPC,
            meta: {
              keepAlive: true
            }
          }
        ]
      },
      // {
      //   path: '/trading',
      //   name: ROUTES.PC.TRADING,
      //   component: Trading,
      //   redirect: '/trading/main',
      //   meta: {
      //     keepAlive: true,
      //     themeColor: '#03242a'
      //   },
      //   children: [
      //     {
      //       path: 'main',
      //       name: ROUTES.PC.TRADING_MAIN,
      //       component: TradingMain,
      //       meta: {
      //         keepAlive: true
      //       }
      //     },
      //     // {
      //     //   path: 'symbols',
      //     //   name: ROUTES.PC.TRADING_SYMBOLS,
      //     //   component: TradingSymbol,
      //     //   meta: {
      //     //     keepAlive: true
      //     //   }
      //     // },
      //     {
      //       path: 'leaderboard',
      //       name: ROUTES.PC.TRADING_LEADERBOARD,
      //       component: TradingLeaderboard,
      //       meta: {
      //         keepAlive: true
      //       }
      //     }
      //     // {
      //     //   path: 'economic-calendar',
      //     //   name: ROUTES.PC.TRADING_ECONOMIC_CALENDAR,
      //     //   component: EconomicCalendar,
      //     //   meta: {
      //     //     keepAlive: true
      //     //   }
      //     // }
      //   ]
      // },
      {
        path: '/trading',
        name: ROUTES.PC.TRADING,
        component: Trading,
        noFlatten: true,
        redirect: '/trading/two-step',
        meta: {
          keepAlive: true,
          themeColor: '#03242a'
        },
        children: [
          {
            path: 'two-step',
            name: ROUTES.PC.TRADING_TWO_STEP,
            component: () => import('@/pc/views/trading/two-step/index.vue'),
            meta: {
              keepAlive: true
            }
          },
          {
            path: 'one-step',
            name: ROUTES.PC.TRADING_ONE_STEP,
            component: () => import('@/pc/views/trading/one-step/index.vue'),
            meta: {
              keepAlive: true
            }
          },
          {
            path: 'instant',
            name: ROUTES.PC.TRADING_INSTANT,
            component: () => import('@/pc/views/trading/instant/index.vue'),
            meta: {
              keepAlive: true
            }
          },
          {
            path: 'climber',
            name: ROUTES.PC.TRADING_CLIMBER,
            component: () => import('@/pc/views/trading/climber/index.vue'),
            meta: {
              keepAlive: true
            }
          }
        ]
      },
      {
        path: '/prop-trader',
        component: PropTrader, // 使用相同的布局组件
        noFlatten: true,
        redirect: '/prop-trader/home',
        children: [
          {
            path: 'home',
            name: ROUTES.PC.PROP_TRADER_HOME,
            component: PropTraderHome,
            meta: {
              keepAlive: true
            }
          },
          {
            path: 'accounts-overview',
            name: ROUTES.PC.ACCOUNTS_OVERVIEW,
            component: PropTraderAccountsOverview,
            meta: {
              keepAlive: true
            }
          },
          {
            path: 'account/:id',
            name: ROUTES.PC.ACCOUNT_DETAIL,
            component: PropTraderAccountDetail,
            meta: {
              keepAlive: false
            }
          },
          {
            path: 'coupons',
            name: ROUTES.PC.COUPON,
            component: PropTraderCoupon,
            meta: {
              keepAlive: true
            }
          },
          {
            path: 'leaderboard',
            name: ROUTES.PC.PROP_TRADER_LEADERBOARD,
            component: PropTraderLeaderboard,
            meta: {
              keepAlive: false
            }
          },
          {
            path: 'billing',
            name: ROUTES.PC.PROP_TRADER_BILLING,
            component: PropTraderBilling,
            meta: {
              keepAlive: false
            }
          },
          {
            path: 'pay-out',
            name: ROUTES.PC.PROP_TRADER_PAY_OUT,
            component: PropTraderPayOut,
            meta: {
              keepAlive: false
            },
            children: [
              {
                path: 'request',
                name: ROUTES.PC.REQUEST_PAYOUT,
                component: RequestPayout,
                meta: {
                  keepAlive: false
                }
              }
            ]
          },
          {
            path: 'add-challenge',
            name: ROUTES.PC.ADD_CHALLENGE,
            component: PropTraderAddChallenge,
            meta: {
              keepAlive: false
            }
          },
          {
            path: 'info',
            name: ROUTES.PC.PROP_TRADER_INFO_PC,
            component: PropTraderInfo,
            meta: {
              keepAlive: false
            }
          },
          {
            path: 'pay-order',
            name: ROUTES.PC.PAY_ORDER,
            component: PropTraderPayOrder,
            meta: {
              keepAlive: false
            }
          },
          {
            path: 'support/contact',
            name: ROUTES.PC.CONTACT_US,
            component: PropTraderContactUs,
            meta: {
              keepAlive: false
            }
          },
          {
            path: 'support/ticket',
            name: ROUTES.PC.MY_TICKETS,
            component: PropTraderMyTickets,
            meta: {
              keepAlive: false
            }
          },
          {
            path: 'affiliate',
            name: ROUTES.PC.PROP_TRADER_AFFILIATE,
            component: PropTraderAffiliate,
            meta: {
              keepAlive: false
            }
          },
          {
            path: 'fund/deposit',
            name: ROUTES.PC.FUND_DEPOSIT,
            component: FundDeposit,
            meta: {
              keepAlive: true
            }
          },
          {
            path: 'fund/withdraw',
            name: ROUTES.PC.FUND_WITHDRAW,
            component: FundWithdraw,
            meta: {
              keepAlive: true
            }
          },
          {
            path: 'fund/history',
            name: ROUTES.PC.FUND_TRANSACTION,
            component: FundTransaction,
            meta: {
              keepAlive: true
            }
          }
        ]
      },
      {
        path: '/about-us',
        name: ROUTES.PC.ABOUT_US,
        component: AboutUs,
        meta: {
          keepAlive: true,
          themeColor: '#03242a'
        }
      },
      {
        path: '/affiliate',
        name: ROUTES.PC.AFFILIATE,
        component: Affiliate,
        redirect: '/affiliate/main',
        meta: {
          keepAlive: true,
          themeColor: '#01272e'
        },
        children: [
          {
            path: 'main',
            name: ROUTES.PC.AFFILIATE_MAIN,
            component: AffiliateMain,
            meta: {
              keepAlive: true
            }
          }
        ]
      },
      {
        path: '/origin-iframe',
        name: ROUTES.PC.ORIGIN_IFRAME,
        component: PCOriginIframe,
        meta: {
          keepAlive: false
        }
      },
      {
        path: '/terms',
        name: ROUTES.PC.TERMS,
        component: Terms,
        meta: {
          keepAlive: true
        }
      },
      {
        path: '/news',
        name: ROUTES.PC.NEWS,
        component: News,
        children: [
          {
            path: 'detail/:id',
            name: ROUTES.PC.NEWS_DETAIL,
            component: NewsDetail,
            meta: {
              keepAlive: false,
              themeColor: '#000'
            }
          }
        ]
      },
      {
        path: '/test/trustpilot',
        name: ROUTES.PC.TRUSTPILOT_TEST,
        component: TrustpilotTest,
        meta: {
          keepAlive: false,
          themeColor: '#667eea'
        }
      },
      // 捕获所有不存在的路由，重定向到PC端首页
      {
        path: '/:pathMatch(.*)*',
        redirect: '/home/main'
      }
    ]
  }
]
