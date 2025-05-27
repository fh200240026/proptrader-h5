import { ROUTES } from '@/constants/routes'

// 导入PC端和共用组件
import HomePC from '@/pc/views/home/index.vue'
import HomeMainPC from '@/pc/views/home/main/index.vue'
import PromotionsPC from '@/pc/views/promotions/index.vue'
import FAQ from '@/pc/views/faq/index.vue'
import FAQPC from '@/pc/views/faq/main/index.vue'
import Trading from '@/pc/views/trading/index.vue'
import TradingMain from '@/pc/views/trading/main/index.vue'

// PC端的路由配置
export const pcNestedRoutes = [
  {
    path: '/',
    name: ROUTES.ROOT,
    children: [
      {
        path: '/home',
        name: ROUTES.HOME,
        component: HomePC,
        redirect: '/home/main',
        meta: {
          keepAlive: true,
          themeColor: '#03242a'
        },
        children: [
          {
            path: 'main',
            name: ROUTES.HOME_MAIN,
            component: HomeMainPC,
            meta: {
              keepAlive: true,
              themeColor: '#003640'
            }
          },
          {
            path: 'promotions',
            name: ROUTES.PROMOTIONS,
            component: PromotionsPC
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
            component: FAQPC,
            meta: {
              keepAlive: true
            }
          }
        ]
      },
      {
        path: '/trading',
        name: ROUTES.TRADING,
        component: Trading,
        redirect: '/trading/main',
        meta: {
          keepAlive: true,
          themeColor: '#03242a'
        },
        children: [
          {
            path: 'main',
            name: ROUTES.TRADING_MAIN,
            component: TradingMain,
            meta: {
              keepAlive: true
            }
          }
        ]
      }
    ]
  }
]
