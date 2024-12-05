<template>
  <van-popup v-model:show="visible" class="pwa-install-popup" :close-on-click-overlay="false">
    <div class="popup-content">
      <div class="popup-header">
        <img src="/favicon.svg" class="app-icon" alt="app icon" />
        <div class="app-info">
          <h3 class="app-name">Vebson Prop Trader</h3>
          <p class="app-desc">安装应用以获得最佳体验</p>
        </div>
      </div>
      <div class="popup-actions">
        <van-button class="install-btn" @click="handleInstall">立即安装</van-button>
        <van-button class="cancel-btn" @click="handleClose">暂不安装</van-button>
      </div>
    </div>
  </van-popup>
</template>

<script setup>
import { ref } from 'vue'
import TouchButton from './TouchButton.vue'
import { showToast } from 'vant'

const visible = ref(false)
const deferredPrompt = ref(null)

const showPrompt = event => {
  console.log('Received beforeinstallprompt event:', event)
  // 检查是否支持 PWA 安装
  if (!event || !event.prompt) {
    console.log('PWA installation not supported')
    return
  }

  deferredPrompt.value = event
  visible.value = true
}

const handleInstall = async () => {
  if (!deferredPrompt.value) {
    console.log('No deferred prompt available')
    return
  }

  try {
    console.log('Prompting for installation...')
    await deferredPrompt.value.prompt()
    const result = await deferredPrompt.value.userChoice
    console.log('Installation result:', result)

    if (result.outcome === 'accepted') {
      showToast('应用安装成功！')
    } else {
      console.log('User declined installation')
    }
  } catch (error) {
    console.error('Installation failed:', error)
    showToast('安装失败，请稍后重试')
  } finally {
    deferredPrompt.value = null
    visible.value = false
  }
}

const handleClose = () => {
  visible.value = false
}

defineExpose({
  showPrompt
})
</script>

<style lang="scss" scoped>
.pwa-install-popup {
  width: 85%;
  border-radius: 16px;
  background: $bg-dark-0;

  .popup-content {
    padding: 20px;
  }

  .popup-header {
    display: flex;
    align-items: center;
    margin-bottom: 20px;

    .app-icon {
      width: 48px;
      height: 48px;
      margin-right: 12px;
      border-radius: 12px;
    }

    .app-info {
      flex: 1;

      .app-name {
        color: $text-white-0;
        font-family: $font-family-semibold;
        font-size: 18px;
        margin-bottom: 4px;
      }

      .app-desc {
        color: $text-gray-1;
        font-size: 14px;
      }
    }
  }

  .popup-actions {
    display: flex;
    flex-direction: column;
    gap: 12px;

    .install-btn,
    .cancel-btn {
      width: 100%;
      height: 44px;
      font-family: $font-family-semibold;
      font-size: 16px;
      border-radius: 22px;
    }

    .cancel-btn {
      background: $field-bg-1;
      color: $text-gray-1;
    }
  }
}
</style>
