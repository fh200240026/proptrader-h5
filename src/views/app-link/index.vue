<template>
  <!-- 判断是否跳转app页面 -->
  <div style="width: 100%; height: 100vh; color: #fff">
    <div v-loading="true"></div>
    <div style="text-align: center">{{ t('LOADINGSTR') }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { saveProBurialPointLogApi } from '@/server/api/save-pro-burial-point-log'
import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
// 获取路由上真实地址
const realUrl = route.query.url

// 尝试跳转app页面
let timer = null
const userAgent = ref('')
const browserOpenApp = () => {
  // 判断是否是微信浏览器，如果是则不做app打开
  const u = navigator.userAgent
  const isWeixin = u.toLowerCase().indexOf('micromessenger') !== -1 // 微信内
  if (isWeixin) {
    router.replace(realUrl)
    return false
  }
  if (u.indexOf('Android') > -1 || u.indexOf('Linux') > -1) {
    userAgent.value = u
    //  安卓处理
    window.location.href = `appvebsonproptrader://${encodeURIComponent(realUrl)}`
    timer = window.setTimeout(function () {
      // 说明跳转到app进来，埋点
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.JUMP_APP,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.JUMP_APP],
        deviceType: 0
      })
      if (realUrl) {
        //  未安装的情况
        router.replace(realUrl)
      }
    }, 5000)
  } else {
    //  IOS处理，直接进对应页面
    // window.location = `appvebsonproptrader://${realUrl}`
    timer = setTimeout(function () {
      // 说明跳转到app进来，埋点
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.JUMP_APP,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.JUMP_APP],
        deviceType: 0
      })
      if (realUrl) {
        //  未安装的情况
        router.replace(realUrl)
      }
    }, 0)
  }
}
browserOpenApp()
</script>

<style lang="scss" scoped></style>
