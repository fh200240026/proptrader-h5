import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppsFlyerStore = defineStore('adjust', () => {
  // 状态
  const appsflyerid = ref('')
  const isApp = ref(false)

  // 获取设备信息
  const getAppsFlyerId = () => {
    // 如果是app里面则设置为localStorage
    const isUni = localStorage.getItem('is-uni')
    const uniAppsflyerid = localStorage.getItem('uni-appsflyerid')
    if (isUni && uniAppsflyerid) {
      appsflyerid.value = uniAppsflyerid
      isApp.value = true
      return
    }

    isApp.value = false
    appsflyerid.value = ''
  }

  return { appsflyerid, isApp, getAppsFlyerId }
})
