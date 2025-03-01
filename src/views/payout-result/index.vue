<template>
  <div class="payout-result">
    <PayoutCompleted v-if="status === 'completed'" />
    <PayoutFailed v-else-if="status === 'failed'" />
    <PayoutProcessing v-else />
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getPayStatusApi } from '@/server/api/get-pay-status'
import PayoutProcessing from './payout-processing.vue'
import PayoutCompleted from './payout-completed.vue'
import PayoutFailed from './payout-failed.vue'
import { showToast } from 'vant'
import { IFRAME_ACTION_TYPE } from '@/constants/enums'
import { i18n } from '@/plugins/i18n'
import { getStoredLocale } from '@/utils/locale'

const route = useRoute()
const status = ref('processing') // 默认显示处理中状态
const pollingTimer = ref(null)
const pollingInterval = 3000 // 轮询间隔3秒
const pollCount = ref(0) // 轮询次数计数
const useMock = ref(false) // 是否使用mock数据，true用于演示，false用于实际对接

// 请求父窗口的语言设置
const handleRequestParentLocale = () => {
  window.parent.postMessage(
    {
      type: IFRAME_ACTION_TYPE.REQUEST_LOCALE
    },
    '*'
  )
}

// 监听来自父窗口的消息
const listenParentPostMessage = event => {
  if (event.data?.type === IFRAME_ACTION_TYPE.SEND_LOCALE) {
    const locale = event.data.locale
    if (locale) {
      i18n.global.locale.value = locale
    }
  }
}

// 查询支付状态
const checkPayStatus = async () => {
  try {
    const proformaNo = route.query.proformaNo
    if (!proformaNo) {
      status.value = 'failed'
      console.error('Missing proformaNo parameter')
      showToast('Missing proformaNo parameter')
      stopPolling() // 停止轮询
      return
    }

    const response = await getPayStatusApi(proformaNo)
    const { payStatus } = response.data
    // 根据支付状态更新显示
    switch (payStatus) {
      case 0: // 失败
        status.value = 'failed'
        stopPolling() // 停止轮询
        break
      case 1: // 成功
        status.value = 'completed'
        stopPolling() // 停止轮询
        break
      case 2: // 处理中
        status.value = 'processing'
        break
    }
  } catch (error) {
    status.value = 'failed'
    console.error('Failed to check payment status:', error)
    stopPolling() // 停止轮询
    showToast(error.message)
  }
}

// mock查询支付状态
const mockCheckPayStatus = async () => {
  pollCount.value++

  // 模拟3次轮询后随机返回成功或失败
  if (pollCount.value >= 3) {
    // 随机返回成功或失败
    const isSuccess = Math.random() > 0.5
    status.value = isSuccess ? 'completed' : 'failed'
    stopPolling()
    return
  }

  // 继续处理中
  status.value = 'processing'
}

// 开始轮询
const startPolling = () => {
  // 立即执行一次
  if (useMock.value) {
    mockCheckPayStatus()
    // 设置定时器
    pollingTimer.value = setInterval(mockCheckPayStatus, pollingInterval)
  } else {
    checkPayStatus()
    // 设置定时器
    pollingTimer.value = setInterval(checkPayStatus, pollingInterval)
  }
}

// 停止轮询
const stopPolling = () => {
  if (pollingTimer.value) {
    clearInterval(pollingTimer.value)
    pollingTimer.value = null
  }
}

onMounted(() => {
  // 添加消息监听
  window.addEventListener('message', listenParentPostMessage)
  // 请求父窗口的语言设置
  handleRequestParentLocale()

  // 从路由参数获取状态
  if (route.query.status) {
    status.value = route.query.status
  }

  // 如果是处理中状态，开始轮询
  if (status.value === 'processing') {
    startPolling()
  }
})

onBeforeUnmount(() => {
  // 移除消息监听
  window.removeEventListener('message', listenParentPostMessage)
  // 组件销毁前停止轮询
  stopPolling()
})
</script>

<style lang="scss" scoped>
.payout-result {
  display: flex;
  justify-content: center;
  align-items: start;
  min-height: 100vh;
  padding: 70px 10px;
  background: $bg-dark-1;
}
</style>
