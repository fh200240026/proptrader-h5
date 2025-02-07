import { defineStore } from 'pinia'
import { ref } from 'vue'
import { PROP_IS_FIRST } from '@constants/enums'
import { useRouter } from 'vue-router'
import { ROUTES } from '@constants/routes'

export const useGuideStore = defineStore('guide', () => {
  const currentRouteFullPath = ref()
  const step = ref(0)

  const router = useRouter()
  const isFirstEnter = !localStorage.getItem(PROP_IS_FIRST)
  const init = () => {
    const href = window.location.href
    // 判断是否在广告页面
    const isAdPage = window.location.pathname.startsWith('/ad')

    // 判断是否第一次进入系统，如果是则进入引导页
    if (isFirstEnter && href.indexOf('/guide') === -1) {
      // 将要跳转的路由存储，start进行跳转
      currentRouteFullPath.value = href
      localStorage.setItem(PROP_IS_FIRST, 'true')
      // 如果是广告页面，则继续保持在广告页面
      if (isAdPage) {
        router.replace({ name: ROUTES.AD })
      } else {
        router.replace({ name: ROUTES.GUIDE })
      }
    }
  }

  const nextStep = () => {
    if (step.value < 4) {
      step.value++
    }
  }

  return {
    init,
    currentRouteFullPath,
    step,
    nextStep
  }
})
