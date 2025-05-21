import { ROUTES } from '@/constants/routes'

// 导入PC端和共用组件
import Home from '@/views/home/index.vue'
import HomeMainPC from '@/views_pc/home/main/index.vue'
import PromotionsPC from '@/views_pc/promotions/index.vue'

// PC端的路由配置
export const pcNestedRoutes = [
  {
    path: '/',
    name: ROUTES.ROOT,
    children: [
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
      }
    ]
  }
]
