<template>
  <div v-if="showInstallButton" class="install-pwa">
    <van-button class="install-btn" @click="handleInstallPWA">
      <template #icon>
        <van-icon name="down" class="download-icon" />
      </template>
      Install App
    </van-button>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { showToast, showDialog } from 'vant'
import TouchButton from './TouchButton.vue'

const deferredPromptEvent = ref(null)

// Device and browser detection
const isIOS = computed(() => {
  const userAgent = navigator.userAgent.toLowerCase()
  return /iphone|ipad|ipod/.test(userAgent)
})

const isAndroid = computed(() => {
  const userAgent = navigator.userAgent.toLowerCase()
  return /android/.test(userAgent)
})

const isChrome = computed(() => {
  const userAgent = navigator.userAgent.toLowerCase()
  return /chrome/.test(userAgent) && !/edge/.test(userAgent)
})

const isSafari = computed(() => {
  const userAgent = navigator.userAgent.toLowerCase()
  return /safari/.test(userAgent) && !/chrome/.test(userAgent)
})

// Show install button if not in standalone mode
const showInstallButton = computed(() => {
  return !window.matchMedia('(display-mode: standalone)').matches
})

const handleInstallPWA = async () => {
  console.log('Install button clicked')
  try {
    // Try standard PWA installation if available
    if (deferredPromptEvent.value) {
      await deferredPromptEvent.value.prompt()
      const result = await deferredPromptEvent.value.userChoice
      console.log('Installation choice:', result)

      if (result.outcome === 'accepted') {
        showToast('App installed successfully!')
      }
      return
    }

    // Show device-specific installation guide
    if (isIOS.value && isSafari.value) {
      showDialog({
        title: 'Add to Home Screen',
        message:
          '1. Tap the Share button at the bottom\n2. Select "Add to Home Screen"\n3. Tap "Add" to complete installation',
        confirmButtonText: 'Got it',
        confirmButtonColor: '#1989fa'
      })
    } else if (isAndroid.value && isChrome.value) {
      showDialog({
        title: 'Add to Home Screen',
        message:
          '1. Tap the menu button "⋮" at the top right\n2. Select "Install app" or "Add to Home screen"\n3. Tap "Install" to complete',
        confirmButtonText: 'Got it',
        confirmButtonColor: '#1989fa'
      })
    } else if (isAndroid.value) {
      showDialog({
        title: 'Add to Home Screen',
        message:
          '1. Open browser menu\n2. Select "Add to Home screen"\n3. Follow the prompts to install',
        confirmButtonText: 'Got it',
        confirmButtonColor: '#1989fa'
      })
    } else {
      showDialog({
        title: 'Add to Home Screen',
        message: isIOS.value
          ? 'Please use Safari browser to visit this page, then use the Share menu to add to Home Screen'
          : 'Please use Chrome browser to visit this page, then use the menu to add to Home Screen',
        confirmButtonText: 'Got it',
        confirmButtonColor: '#1989fa'
      })
    }
  } catch (error) {
    console.error('Installation failed:', error)
    showToast('Operation failed, please try again')
  } finally {
    deferredPromptEvent.value = null
  }
}

onMounted(() => {
  try {
    // Check if running in standalone mode
    if (window.matchMedia('(display-mode: standalone)').matches) {
      console.log('Running in standalone mode')
      return
    }

    // Set up installation prompt listener
    const handleBeforeInstallPrompt = e => {
      console.log('Caught beforeinstallprompt event:', e)
      e.preventDefault()
      deferredPromptEvent.value = e
    }

    // Set up installation success listener
    const handleAppInstalled = event => {
      console.log('PWA was installed')
      showToast('App installed successfully!')
      deferredPromptEvent.value = null
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    window.addEventListener('appinstalled', handleAppInstalled)

    // Clean up event listeners
    onBeforeUnmount(() => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
      window.removeEventListener('appinstalled', handleAppInstalled)
    })
  } catch (error) {
    console.error('Error in PWA setup:', error)
  }
})

defineExpose({
  handleInstallPWA
})
</script>

<style lang="scss" scoped>
.install-pwa {
  position: fixed;
  right: 16px;
  bottom: 80px;
  z-index: 100;

  .install-btn {
    display: flex;
    align-items: center;
    height: 36px;
    padding: 0 12px;
    background: $primary-color;
    color: $text-white-0;
    font-size: 14px;
    gap: 4px;
    border-radius: 18px;
    box-shadow: 0 2px 8px rgb(0 0 0 / 20%);
  }

  .download-icon {
    font-size: 16px;
  }
}
</style>
