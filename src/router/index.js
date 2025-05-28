import { createRouter, createWebHashHistory } from 'vue-router'
import Cookies from 'js-cookie'
import { ROUTES } from '@/constants/routes'
import { flattenRoutes } from './helpers/flatten-routes'
import { setupNetworkListener } from './helpers/network-listener'
import { setupRouterGuards } from './setup-router-guards'

// 直接导入所有路由组件 / 应用模块目前都较小,暂且无需使用路由懒加载
import Register from '@/views/register/index.vue'
import Login from '@/views/login/index.vue'
import ForgotPassword from '@/views/forgot-password/index.vue'
import PrivacyPolicy from '@/views/privacy-policy/index.vue'
import HomeOld from '@/views/home_old/index.vue'
import HomeOldMain from '@/views/home_old/main/index.vue'
import ChallengeRules from '@/views/home_old/challenge-rules/index.vue'
import HomeStepPhaseOne from '@/views/home_old/step/PhaseOne.vue'
import HomeStepPhaseTwo from '@/views/home_old/step/PhaseTwo.vue'
import HomeTradingConditionPhaseOne from '@/views/home_old/tradingCondition/PhaseOne.vue'
import HomeTradingConditionPhaseTwo from '@/views/home_old/tradingCondition/PhaseTwo.vue'
import FreeAccount from '@/views/free-account/index.vue'
import PayLater from '@/views/pay-later/index.vue'
import Certificate from '@/views/certificate/index.vue'

import Home from '@/views/home/index.vue'
import HomeMain from '@/views/home/main/index.vue'
import Leaderboard from '@/views/home_old/leaderboard/index.vue'
import Promotions from '@/views/home/promotions/index.vue'
import PromotionDetail from '@/views/home/promotions/detail/index.vue'
import Account from '@/views/account/index.vue'
import AccountMain from '@/views/account/main/index.vue'
import AccountDetail from '@/views/account/detail/index.vue'
import AddChallenge from '@/views/account/add-challenge/index.vue'
import PayOrder from '@/views/account/pay-order/index.vue'
import FreeTrial from '@/views/account/free-trial/index.vue'
import FAQ from '@/views/faq/index.vue'
import FAQMain from '@/views/faq/main/index.vue'
import FAQDetail from '@/views/faq/detail/index.vue'
import Me from '@/views/me/index.vue'
import MeMain from '@/views/me/main/index.vue'
import PayOut from '@/views/me/pay-out/index.vue'
import PayOutDetail from '@/views/me/pay-out/detail/index.vue'
import PersonalCenter from '@/views/me/personal-center/index.vue'
import SecurityManagement from '@/views/me/personal-center/security-management/index.vue'
import Information from '@/views/me/personal-center/information/index.vue'
import Bank from '@/views/me/personal-center/bank/index.vue'
import AddBank from '@/views/me/personal-center/bank/add-bank/index.vue'
import ContactUs from '@/views/me/personal-center/contact-us/index.vue'
import IBPrograme from '@/views/me/personal-center/contact-us/ib-programe/index.vue'
import MyTickets from '@/views/me/personal-center/contact-us/my-tickets/index.vue'
import MyBilling from '@/views/me/my-billing/index.vue'
import MyCoupons from '@/views/me/my-coupons/index.vue'
import DepositFunds from '@/views/me/deposit-funds/index.vue'
import AddDepositFunds from '@/views/me/deposit-funds/add-deposit-funds/index.vue'
import LocalTransfer from '@/views/me/deposit-funds/add-deposit-funds/local-transfer/index.vue'
import VariousTransfer from '@/views/me/deposit-funds/add-deposit-funds/various-transfer/index.vue'
import WithdrawFunds from '@/views/me/withdraw-funds/index.vue'
import AddWithdrawFunds from '@/views/me/withdraw-funds/add-withdraw-funds/index.vue'
import Ad from '@/views/ad/index.vue'
// import AdMain from '@/views/ad/main/index.vue'
// import AD_PWA from '@/views/ad/pwa/index.vue'
import Guide from '@/views/guide/index.vue'
import Chat from '@/views/home/chat/index.vue'
import APPLink from '@/views/app-link/index.vue'
import OriginIframe from '@/views/origin-iframe/index.vue'
import PayoutResult from '@/views/payout-result/index.vue'
import TestPay from '@/views/test-pay/index.vue'
import Affiliate from '@/views/affiliate/index.vue'
import AffiliateCommissionDetails from '@/views/affiliate/AffiliateCommissionDetails.vue'
import AffiliateWithdrawHistory from '@/views/affiliate/AffiliateWithdrawHistory.vue'
import TermsOfUse from '@/views/home/terms/index.vue'
import Free1K from '@/views/home/free1k/free1k.vue'
// 原始的多层级路由配置
export const nestedRoutes = [
  {
    path: '/',
    name: ROUTES.ROOT,
    children: [
      // 注册页面合并到登录页面，屏蔽注册页面路由先
      // {
      //   path: '/register',
      //   name: ROUTES.REGISTER,
      //   component: Register
      // },
      {
        path: '/login',
        name: ROUTES.LOGIN,
        component: Login,
        meta: {
          themeColor: '#0d1b36'
        }
      },
      {
        path: '/forgot-password',
        name: ROUTES.FORGOT_PASSWORD,
        component: ForgotPassword,
        meta: {
          themeColor: '#0d1b36'
        }
      },
      {
        path: '/privacy-policy',
        name: ROUTES.PRIVACY_POLICY,
        component: PrivacyPolicy,
        meta: {
          keepAlive: false,
          themeColor: '#03242a'
        }
      },
      {
        path: '/home-old',
        name: ROUTES.HOME_OLD,
        component: HomeOld,
        redirect: '/home-old/main',
        meta: {
          keepAlive: true,
          themeColor: '#03242a'
        },
        children: [
          {
            path: 'main',
            name: ROUTES.HOME_OLD_MAIN,
            component: HomeOldMain,
            meta: {
              keepAlive: true
              // themeColor: '#0c0c0c'
            }
          },
          {
            path: 'challenge-rules',
            name: ROUTES.CHALLENGE_RULES,
            component: ChallengeRules
          },
          {
            path: 'leaderboard',
            name: ROUTES.LEADERBOARD,
            component: Leaderboard
          },
          {
            path: 'promotions',
            name: ROUTES.PROMOTIONS,
            component: Promotions,
            children: [
              {
                path: 'detail/:id',
                name: ROUTES.PROMOTION_DETAIL,
                component: PromotionDetail
              }
            ]
          },
          // {
          //   path: 'step',
          //   name: ROUTES.HOME_STEP,
          //   component: HomeStep
          // },
          {
            path: 'step-phase-one',
            name: ROUTES.HOME_STEP_PHASE_ONE,
            component: HomeStepPhaseOne
          },
          {
            path: 'step-phase-two',
            name: ROUTES.HOME_STEP_PHASE_TWO,
            component: HomeStepPhaseTwo
          },
          // {
          //   path: 'trading-condition',
          //   name: ROUTES.HOME_TRADING_CONDITION,
          //   component: HomeTradingCondition
          // },
          {
            path: 'trading-condition-phase-one',
            name: ROUTES.HOME_TRADING_CONDITION_PHASE_ONE,
            component: HomeTradingConditionPhaseOne
          },
          {
            path: 'trading-condition-phase-two',
            name: ROUTES.HOME_TRADING_CONDITION_PHASE_TWO,
            component: HomeTradingConditionPhaseTwo
          },
          {
            path: 'chat',
            name: ROUTES.CHAT,
            component: Chat
          }
        ]
      },
      {
        path: '/home',
        name: ROUTES.HOME,
        component: Home,
        redirect: '/home/main',
        meta: {
          keepAlive: true,
          themeColor: '#03242a'
        },
        children: [
          {
            path: 'main',
            name: ROUTES.HOME_MAIN,
            component: HomeMain,
            meta: {
              keepAlive: true,
              themeColor: '#003640'
            }
          },
          {
            path: 'promotions',
            name: ROUTES.PROMOTIONS,
            component: Promotions
          },
          {
            path: 'terms',
            name: ROUTES.TERMS,
            component: TermsOfUse
          },
          {
            path: 'free1k',
            name: ROUTES.FREE1K,
            component: Free1K
          }
        ]
      },
      {
        path: 'chat',
        name: ROUTES.CHAT,
        component: Chat
      },
      {
        path: '/account',
        name: ROUTES.ACCOUNT,
        component: Account,
        redirect: '/account/main',
        meta: {
          keepAlive: false,
          themeColor: '#03242a'
        },
        children: [
          {
            path: 'main',
            name: ROUTES.ACCOUNT_MAIN,
            component: AccountMain,
            meta: {
              keepAlive: false
            }
          },
          {
            path: 'detail/:id',
            name: ROUTES.ACCOUNT_DETAIL,
            component: AccountDetail,
            meta: {
              keepAlive: false
            }
          },
          {
            path: 'add-challenge',
            name: ROUTES.ADD_CHALLENGE,
            component: AddChallenge,
            meta: {
              themeColor: '#0b2334'
            }
          },
          {
            path: 'pay-order',
            name: ROUTES.PAY_ORDER,
            component: PayOrder,
            meta: { keepAlive: false }
          },
          {
            path: 'free-trial',
            name: ROUTES.FREE_TRIAL,
            component: FreeTrial
          }
        ]
      },
      {
        path: '/faq',
        name: ROUTES.FAQ,
        component: FAQ,
        redirect: '/faq/main',
        meta: {
          keepAlive: true,
          themeColor: '#03242a'
        },
        children: [
          {
            path: 'main',
            name: ROUTES.FAQ_MAIN,
            component: FAQMain,
            meta: {
              keepAlive: true
            }
          },
          {
            path: 'faq-detail/:sectionIndex/:itemIndex',
            name: ROUTES.FAQ_DETAIL,
            component: FAQDetail
          }
        ]
      },
      {
        path: '/me',
        name: ROUTES.ME,
        component: Me,
        redirect: '/me/main',
        meta: {
          keepAlive: true,
          themeColor: '#03242a'
        },
        children: [
          {
            path: 'main',
            name: ROUTES.ME_MAIN,
            component: MeMain,
            meta: {
              keepAlive: true,
              themeColor: '#111111'
            }
          },
          {
            path: 'pay-out',
            name: ROUTES.PAY_OUT,
            component: PayOut,
            children: [
              {
                path: 'detail',
                name: ROUTES.PAYOUT_DETAIL,
                component: PayOutDetail
              }
            ]
          },
          {
            path: 'personal-center',
            name: ROUTES.PERSONAL_CENTER,
            component: PersonalCenter,
            children: [
              {
                path: 'security-management',
                name: ROUTES.SECURITY_MANAGEMENT,
                component: SecurityManagement
              },
              {
                path: 'information',
                name: ROUTES.INFORMATION,
                component: Information
              },
              {
                path: 'bank',
                name: ROUTES.BANK,
                component: Bank,
                children: [
                  {
                    path: 'add-bank',
                    name: ROUTES.ADD_BANK,
                    component: AddBank
                  }
                ]
              },
              {
                path: 'contact-us',
                name: ROUTES.CONTACT_US,
                component: ContactUs,
                children: [
                  {
                    path: 'ib-programe',
                    name: ROUTES.IB_PROGRAME,
                    component: IBPrograme
                  },
                  {
                    path: 'my-tickets',
                    name: ROUTES.MY_TICKETS,
                    component: MyTickets
                  }
                ]
              },
              {
                path: 'my-billing',
                name: ROUTES.MY_BILLING,
                component: MyBilling
              },
              {
                path: 'my-coupons',
                name: ROUTES.MY_COUPONS,
                component: MyCoupons
              },
              {
                path: 'deposit-funds',
                name: ROUTES.DEPOSIT_FUNDS,
                component: DepositFunds,
                children: [
                  {
                    path: 'add-deposit-funds',
                    name: ROUTES.ADD_DEPOSIT_FUNDS,
                    component: AddDepositFunds,
                    meta: {
                      keepAlive: true
                    },
                    children: [
                      {
                        path: 'local-transfer',
                        name: ROUTES.LOCAL_TRANSFER,
                        component: LocalTransfer
                      },
                      {
                        path: 'various-transfer',
                        name: ROUTES.VARIOUS_TRANSFER,
                        component: VariousTransfer
                      }
                    ]
                  }
                ]
              },
              {
                path: 'withdraw-funds',
                name: ROUTES.WITHDRAW_FUNDS,
                component: WithdrawFunds
              },
              {
                path: 'add-withdraw-funds',
                name: ROUTES.ADD_WITHDRAW_FUNDS,
                component: AddWithdrawFunds
              }
            ]
          }
        ]
      },
      // {
      //   path: '/ad',
      //   name: ROUTES.AD,
      //   component: Ad,
      //   redirect: '/ad/main',
      //   meta: {
      //     keepAlive: true,
      //     themeColor: '#03242a'
      //   },
      //   children: [
      //     {
      //       path: 'main',
      //       name: ROUTES.AD_MAIN,
      //       component: AdMain
      //     },
      //     {
      //       path: 'pwa',
      //       name: ROUTES.AD_PWA,
      //       component: AD_PWA
      //     }
      //   ]
      // },
      {
        path: '/ad',
        name: ROUTES.AD,
        component: Ad,
        meta: {
          themeColor: '#fff'
        },
        children: [
          {
            path: 'pwa',
            name: ROUTES.AD_PWA,
            component: Ad
          }
        ]
      },
      {
        path: '/guide',
        name: ROUTES.GUIDE,
        component: Guide,
        meta: {
          themeColor: '#040818'
        }
      },
      {
        path: '/h5app',
        name: ROUTES.APP_LINK,
        component: APPLink,
        meta: {
          themeColor: '#03242b'
        }
      },
      {
        path: '/origin-iframe',
        name: ROUTES.ORIGIN_IFRAME,
        component: OriginIframe,
        meta: {
          themeColor: '#03242b'
        }
      },
      {
        path: 'payout-result',
        name: ROUTES.PAYOUT_RESULT,
        component: PayoutResult,
        meta: {
          themeColor: '#03242b'
        }
      },
      {
        path: 'test-pay',
        name: ROUTES.TEST_PAY,
        component: TestPay,
        meta: {
          themeColor: '#03242b'
        }
      },
      {
        path: '/free-account',
        name: ROUTES.FREE_ACCOUNT,
        component: FreeAccount,
        meta: {
          themeColor: '#f1295e'
        }
      },
      {
        path: '/pay-later',
        name: ROUTES.PAY_LATER,
        component: PayLater,
        meta: {
          themeColor: '#2258df'
        }
      },
      {
        path: '/certificate/:login/:stepNumber',
        name: ROUTES.CERTIFICATE,
        component: Certificate,
        meta: {
          keepAlive: false,
          themeColor: '#03242a'
        }
      },
      {
        path: '/affiliate',
        name: ROUTES.AFFILIATE,
        component: Affiliate,
        meta: {
          keepAlive: false,
          themeColor: '#1b266f'
        },
        children: [
          {
            path: '/affiliate/commission-details',
            name: ROUTES.COMMISSION_DETAILS,
            component: AffiliateCommissionDetails,
            meta: {
              keepAlive: false
            }
          },
          {
            path: '/affiliate/withdraw-history',
            name: ROUTES.COMMISSION_WITHDRAW_HISTORY,
            component: AffiliateWithdrawHistory,
            meta: {
              keepAlive: false
            }
          }
        ]
      }
    ]
  }
]

// 使用扁平化后的路由配置
const routes = flattenRoutes(nestedRoutes)

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

// 设置路由守卫
setupRouterGuards(router)

// 添加全局前置守卫，记录路由来源
router.beforeEach((to, from, next) => {
  // 如果是从登录页跳转到其他页面，记录来源
  if (from.name === ROUTES.LOGIN) {
    to.meta.fromRoute = ROUTES.LOGIN
  }
  next()
})

// 设置网络状态监听
setupNetworkListener(router)

export function setupRouter(app) {
  app.use(router)
}

export default router
