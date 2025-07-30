<template>
  <!-- PC端内嵌iframe -->
  <div class="pc-origin-iframe">
    <div class="iframe-container">
      <!-- 页面标题栏 -->
      <div class="page-header">
        <h1 class="page-title">
          <el-icon class="title-icon back-icon" @click="goBack">
            <svg
              viewBox="64 64 896 896"
              focusable="false"
              width="1em"
              height="1em"
              fill="currentColor"
            >
              <path
                d="M793 242H366v-74c0-6.7-7.7-10.4-12.9-6.3l-142 112a8 8 0 000 12.6l142 112c5.2 4.1 12.9.4 12.9-6.3v-74h415v470H175c-4.4 0-8 3.6-8 8v60c0 4.4 3.6 8 8 8h618c35.3 0 64-28.7 64-64V306c0-35.3-28.7-64-64-64z"
              ></path>
            </svg>
          </el-icon>
          {{ title }}
        </h1>
      </div>

      <!-- iframe内容区域 -->
      <div class="iframe-content" :style="{ backgroundColor }">
        <iframe
          v-if="link"
          :src="link"
          frameborder="0"
          class="payment-iframe"
          @load="onIframeLoad"
        ></iframe>
        <div v-else class="no-link-message">
          <el-icon size="48" color="#ccc">
            <svg
              viewBox="64 64 896 896"
              focusable="false"
              width="1em"
              height="1em"
              fill="currentColor"
            >
              <path
                d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm-32 232c0-4.4 3.6-8 8-8h48c4.4 0 8 3.6 8 8v272c0 4.4-3.6 8-8 8h-48c-4.4 0-8-3.6-8-8V296zm32 440a48.01 48.01 0 0 1 0-96 48.01 48.01 0 0 1 0 96z"
              ></path>
            </svg>
          </el-icon>
          <p>{{ t('ORIGIN_IFRAME.NO_LINK') }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ElIcon, ElMessageBox } from 'element-plus'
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
    backgroundColor: isPayPage ? '#f8f9fa' : '#fff',
    title: isPayPage
      ? route.query.title || t('BACK_ORIGIN_IFRAME_KEYS.PAY_TITLE')
      : route.query.title
  }
})

const title = computed(() => {
  return getPageConfig.value.title || 'Payment'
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

const onIframeLoad = () => {
  console.log('Iframe loaded successfully')
}

onMounted(() => {
  window.addEventListener('message', listenIframePostMessage)
})

onBeforeUnmount(() => {
  window.removeEventListener('message', listenIframePostMessage)
})

// 返回之前做2次确认的配置
const goBack = () => {
  if (!key.value || !Object.values(BACK_ORIGIN_IFRAME_KEYS).includes(key.value)) {
    router.back()
    return
  }

  // 二次确认
  ElMessageBox.confirm(t(`ORIGIN_IFRAME.CONFIRM.${key.value}`), '', {
    confirmButtonText: t('ORIGIN_IFRAME.CONFIRM_BTN'),
    cancelButtonText: t('ORIGIN_IFRAME.CANCEL'),
    type: 'warning',
    customClass: 'pc-origin-iframe-confirm'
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

defineOptions({
  name: 'PCOriginIframe'
})
</script>

<style lang="scss" scoped>
.pc-origin-iframe {
  min-height: 100vh;
  background: #f8f9fa;

  .iframe-container {
    margin: 0 auto;
    max-width: 1200px;
    background: #fff;
    box-shadow: 0 4px 12px rgb(0 0 0 / 5%);
  }

  .page-header {
    padding: 20px 24px;
    border-bottom: 1px solid #e8e8e8;
    background: #fff;

    .page-title {
      display: flex;
      align-items: center;
      margin: 0;
      color: $primary-color-background;
      font-size: 20px;
      font-weight: 600;

      .title-icon {
        margin-right: 12px;
        color: $primary-color-pc;
        font-size: 18px;
        cursor: pointer;
        transition: all 0.3s ease;

        &:hover {
          color: #c44721;
          transform: translateX(-2px);
        }
      }
    }
  }

  .iframe-content {
    position: relative;
    height: calc(100vh - 80px);
    min-height: 600px;
    background: #fff;

    .payment-iframe {
      width: 100%;
      height: 100%;
      border: none;
      border-radius: 0 0 8px 8px;
    }

    .no-link-message {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      height: 100%;
      color: #999;
      text-align: center;

      p {
        margin-top: 16px;
        font-size: 16px;
      }
    }
  }
}

// 响应式设计
@media (width <= 768px) {
  .pc-origin-iframe {
    .iframe-container {
      margin: 0;
      box-shadow: none;
    }

    .page-header {
      padding: 16px 20px;

      .page-title {
        font-size: 18px;

        .title-icon {
          font-size: 16px;
        }
      }
    }

    .iframe-content {
      height: calc(100vh - 60px);
    }
  }
}
</style>

<style lang="scss">
.pc-origin-iframe-confirm {
  .el-message-box__container {
    margin-top: 10px !important;
  }
}
</style>
