import { createRouter, createWebHistory } from 'vue-router'
import { ROUTES } from '@/constants/routes'

const routes = [
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/register',
    name: ROUTES.REGISTER,
    component: () => import('@/views/register/index.vue')
  },
  {
    path: '/login',
    name: ROUTES.LOGIN,
    component: () => import('@/views/login/index.vue')
  },
  {
    path: '/forgot-password',
    name: ROUTES.FORGOT_PASSWORD,
    component: () => import('@/views/forgot-password/index.vue')
  },
  {
    path: '/home',
    name: ROUTES.HOME,
    component: () => import('@/views/home/index.vue')
  },
  {
    path: '/account',
    name: ROUTES.ACCOUNT,
    component: () => import('@/views/account/index.vue')
  },
  {
    path: '/faq',
    name: ROUTES.FAQ,
    component: () => import('@/views/faq/index.vue')
  },
  {
    path: '/me',
    name: ROUTES.ME,
    component: () => import('@/views/me/index.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
