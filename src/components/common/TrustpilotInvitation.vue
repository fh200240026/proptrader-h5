<template>
  <!-- 这是一个无UI的功能组件，用于处理Trustpilot邀请逻辑 -->
</template>

<script setup name="TrustpilotInvitation">
import { onMounted } from 'vue'

// 组件props，支持外部传入邀请参数
const props = defineProps({
  // 收件人邮箱
  recipientEmail: {
    type: String,
    default: 'keralacs1@gmail.com'
  },
  // 收件人姓名
  recipientName: {
    type: String,
    default: 'Reshma'
  },
  // 参考ID（如订单号）
  referenceId: {
    type: String,
    default: 'Order_07141327'
  },
  // 邀请来源
  source: {
    type: String,
    default: 'InvitationScript'
  },
  // 位置ID
  locationId: {
    type: String,
    default: 'IP地址'
  },
  // 是否自动发送邀请
  autoSend: {
    type: Boolean,
    default: true
  }
})

// 发送Trustpilot邀请
const sendTrustpilotInvitation = () => {
  try {
    // 检查Trustpilot是否已加载
    if (typeof window.tp !== 'function') {
      console.warn('Trustpilot SDK尚未加载完成，等待重试...')
      // 延迟重试
      setTimeout(sendTrustpilotInvitation, 1000)
      return
    }

    // 构建邀请参数
    const trustpilot_invitation = {
      recipientEmail: props.recipientEmail,
      recipientName: props.recipientName,
      referenceId: props.referenceId,
      source: props.source,
      locationId: props.locationId
    }

    console.log('发送Trustpilot邀请:', trustpilot_invitation)

    // 调用Trustpilot API创建邀请
    window.tp('createInvitation', trustpilot_invitation)

    console.log('Trustpilot邀请已成功发送')
  } catch (error) {
    console.error('发送Trustpilot邀请时出错:', error)
  }
}

// 手动发送邀请的方法（暴露给父组件使用）
const sendInvitation = (customParams = {}) => {
  const invitationParams = {
    recipientEmail: customParams.recipientEmail || props.recipientEmail,
    recipientName: customParams.recipientName || props.recipientName,
    referenceId: customParams.referenceId || props.referenceId,
    source: customParams.source || props.source,
    locationId: customParams.locationId || props.locationId
  }

  if (typeof window.tp === 'function') {
    window.tp('createInvitation', invitationParams)
    console.log('手动发送Trustpilot邀请:', invitationParams)
  } else {
    console.warn('Trustpilot SDK未加载，无法发送邀请')
  }
}

// 组件挂载时的逻辑
onMounted(() => {
  // 如果启用自动发送，则在DOM加载完成后发送邀请
  if (props.autoSend) {
    // 确保页面完全加载后再发送
    setTimeout(sendTrustpilotInvitation, 2000)
  }
})

// 暴露方法给父组件
defineExpose({
  sendInvitation
})
</script>

<style scoped>
/* 无需样式，这是一个功能组件 */
</style>
