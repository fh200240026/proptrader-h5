import { ROUTES } from '@/constants/routes'

// 导入组件
import Login from '@/views/login/index.vue'
import ForgotPassword from '@/views/forgot-password/index.vue'
import PrivacyPolicy from '@/views/privacy-policy/index.vue'

export default [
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
  }
]
