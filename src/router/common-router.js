import { ROUTES } from '@/constants/routes'
import { detectDeviceType } from '@/composables/useDeviceType'

// 导入组件
import Login from '@/views/login/index.vue'
import PCLogin from '@/pc/views/login/index.vue'
import ForgotPassword from '@/views/forgot-password/index.vue'
import PcForgotPassword from '@/pc/views/forgot-password/index.vue'
import PrivacyPolicy from '@/views/privacy-policy/index.vue'

const isPC = detectDeviceType()

export default [
  {
    path: '/login',
    name: ROUTES.LOGIN,
    component: isPC ? PCLogin : Login,
    meta: {
      themeColor: '#0d1b36'
    }
  },
  {
    path: '/forgot-password',
    name: ROUTES.FORGOT_PASSWORD,
    component: isPC ? PcForgotPassword : ForgotPassword,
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
