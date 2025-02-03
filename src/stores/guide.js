import { defineStore } from 'pinia'
import { ref } from 'vue'
import { PROP_IS_FIRST } from '@constants/enums'
import { useRouter } from 'vue-router'
import { ROUTES } from '@constants/routes'

export const useGuideStore = defineStore('guide', () => {
  const currentRouteFullPath = ref()

  const router = useRouter()
  const isFirstEnter = !localStorage.getItem(PROP_IS_FIRST)
  const init = () => {
    const href = window.location.href
    // 判断是否第一次进入系统，如果是则进入引导页
    if (isFirstEnter && href.indexOf('/guide') === -1) {
      // 将要跳转的路由存储，start进行跳转
      currentRouteFullPath.value = href
      localStorage.setItem(PROP_IS_FIRST, 'true')
      router.replace({ name: ROUTES.GUIDE })
    }
  }

  return {
    init,
    currentRouteFullPath
  }
})
