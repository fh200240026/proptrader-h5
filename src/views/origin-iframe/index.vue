<template>
  <!-- 内嵌iframe -->
  <div class="chat-container">
    <sub-page-layout :title="title" :callback="goBack">
      <div class="content" :style="{ backgroundColor }">
        <iframe v-if="link" style="width: 100%; height: 100%" :src="link" frameborder="0"></iframe>
      </div>
    </sub-page-layout>
  </div>
</template>

<script setup>
import { showConfirmDialog } from 'vant'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import { useRoute, useRouter } from 'vue-router'
import { computed, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import { BACK_ORIGIN_IFRAME_KEYS } from '@/constants/texts'
import { IFRAME_ACTION_TYPE } from '@/constants/enums'
import { getStoredLocale } from '@/utils/locale'

const route = useRoute()
const router = useRouter()
const { t } = useI18n()

// 统一处理支付相关页面的配置
const getPageConfig = computed(() => {
  const isPayPage = link.value.includes('pay')
  return {
    backgroundColor: isPayPage ? '#03242a' : '#fff',
    title: isPayPage
      ? route.query.title || t('BACK_ORIGIN_IFRAME_KEYS.PAY_TITLE')
      : route.query.title
  }
})

const title = computed(() => {
  return getPageConfig.value.title
})

const link = computed(() => {
  return route.query.link ? decodeURIComponent(route.query.link) : ''
})

const backgroundColor = computed(() => {
  return getPageConfig.value.backgroundColor
})

const key = computed(() => {
  return route.query.key
})

// 处理来自iframe的消息
const listenIframePostMessage = event => {
  if (event.data?.type === IFRAME_ACTION_TYPE.NAVIGATE_TO_ROUTE) {
    router.push({ name: event.data.route })
  } else if (event.data?.type === IFRAME_ACTION_TYPE.NAVIGATE_BACK) {
    // 支持指定回退层数
    const steps = event.data.steps || -1
    router.go(steps)
  } else if (event.data?.type === IFRAME_ACTION_TYPE.REQUEST_LOCALE) {
    // 获取当前语言并发送给iframe
    const locale = getStoredLocale()
    const iframe = document.querySelector('iframe')
    if (iframe && iframe.contentWindow) {
      iframe.contentWindow.postMessage(
        {
          type: IFRAME_ACTION_TYPE.SEND_LOCALE,
          locale
        },
        '*'
      )
    }
  }
}

onMounted(() => {
  window.addEventListener('message', listenIframePostMessage)
})

onBeforeUnmount(() => {
  window.removeEventListener('message', listenIframePostMessage)
})

// 返回之前做2次确认的配置
const goBack = func => {
  if (!key.value || !Object.values(BACK_ORIGIN_IFRAME_KEYS).includes(key.value)) {
    func()
    return
  }

  // 二次确认
  showConfirmDialog({
    message: t(`ORIGIN_IFRAME.CONFIRM.${key.value}`),
    confirmButtonText: t('ORIGIN_IFRAME.CONFIRM_BTN'),
    cancelButtonText: t('ORIGIN_IFRAME.CANCEL')
  })
    .then(() => {
      // on confirm - 智能后退直到离开当前页面
      smartGoBack()
    })
    .catch(() => {
      // on cancel
    })
}

// 智能后退函数
const smartGoBack = () => {
  const currentRoute = route.fullPath
  const currentLink = link.value

  // 执行第一次后退
  router.back()

  // 检查是否真的离开了当前页面
  setTimeout(() => {
    // 如果还在同一个iframe页面（路由路径相同且link相同）
    if (route.fullPath === currentRoute && link.value === currentLink) {
      // 继续后退
      smartGoBack()
    }
  }, 100)
}
</script>

<style lang="scss" scoped>
.chat-container {
  width: 100vw;
  height: 100%;
  background-color: $bg-dark-1;
  color: $text-white-0;

  .content {
    height: 100%;
    margin: 0 10px;
    border-radius: 20px;
    background-color: #fff;
    overflow: hidden;
  }
}
</style>
