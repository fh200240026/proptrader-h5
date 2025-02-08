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
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { PROP_IS_FIRST } from '@constants/enums'

const router = useRouter()
const deferredPromptEvent = ref(null)
const canInstall = ref(false)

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

// Show install button if not in standalone mode and can be installed
const showInstallButton = computed(() => {
  return !window.matchMedia('(display-mode: standalone)').matches && canInstall.value
})

const handleInstallPWA = async () => {
  try {
    const channelCode =
      window.location.href.split('channelCode=')[1]?.split?.('&')[0]?.split?.('#/')[0] || 'prop'
    console.log('Install button clicked, deferredPromptEvent:', deferredPromptEvent.value)
    const isFirstEnter = !localStorage.getItem(PROP_IS_FIRST)

    if (!deferredPromptEvent.value) {
      console.log('No deferred prompt event available')
      // Check if already installed
      if (window.matchMedia('(display-mode: standalone)').matches) {
        showToast('App already installed')
        return
      }

      // Check if PWA installation is supported
      if ('serviceWorker' in navigator) {
        try {
          const registration = await navigator.serviceWorker.getRegistration()
          if (registration?.waiting || registration?.active) {
            console.log('Service worker is ready')
          }
        } catch (err) {
          console.error('Service worker check failed:', err)
        }
      }

      // Show device-specific installation guide
      if (isIOS.value && isSafari.value) {
        showDialog({
          title: 'Add to Home Screen',
          message:
            '1. Tap the Share button at the bottom\n2. Select "Add to Home Screen"\n3. Tap "Add" to complete installation',
          confirmButtonText: 'Got it',
          confirmButtonColor: '#1989fa',
          onConfirm: () => {
            if (isFirstEnter) {
              router.push({ name: ROUTES.GUIDE })
            } else {
              router.push({ name: ROUTES.HOME, query: { channelCode } })
            }
          }
        })
      } else if (isAndroid.value && isChrome.value) {
        showDialog({
          title: 'Add to Home Screen',
          message:
            '1. Tap the menu button "⋮" at the top right\n2. Select "Install app" or "Add to Home screen"\n3. Tap "Install" to complete',
          confirmButtonText: 'Got it',
          confirmButtonColor: '#1989fa',
          onConfirm: () => {
            console.log('isFirstEnter:xxxxxxxxxx ', isFirstEnter)
            if (isFirstEnter) {
              router.push({ name: ROUTES.GUIDE })
            } else {
              router.push({ name: ROUTES.HOME, query: { channelCode } })
            }
          }
        })
      } else if (isChrome.value) {
        showDialog({
          title: 'Install App',
          message:
            'Look for the install icon in the address bar or find "Install app" in the browser menu',
          confirmButtonText: 'Got it',
          confirmButtonColor: '#1989fa',
          onConfirm: () => {
            if (isFirstEnter) {
              router.push({ name: ROUTES.GUIDE })
            } else {
              router.push({ name: ROUTES.HOME, query: { channelCode } })
            }
          }
        })
      } else {
        showDialog({
          title: 'Browser Notice',
          message: isIOS.value
            ? 'Please use Safari browser to visit this page, then use the Share menu to add to Home Screen'
            : 'Please use Chrome browser to visit this page, then use the menu to add to Home Screen',
          confirmButtonText: 'Got it',
          confirmButtonColor: '#1989fa',
          onConfirm: () => {
            if (isFirstEnter) {
              router.push({ name: ROUTES.GUIDE })
            } else {
              router.push({ name: ROUTES.HOME, query: { channelCode } })
            }
          }
        })
      }
      return
    }

    // Show installation prompt
    await deferredPromptEvent.value.prompt()
    const result = await deferredPromptEvent.value.userChoice
    console.log('Installation choice:', result)

    // 安装提示
    if (result.outcome !== 'dismissed') {
      // showToast('App installed successfully!')
    }
    // 取消、安装都去首页
    canInstall.value = false
    // window.location.href = `https://vproptrader.com?channelCode=${channelCode}`
    if (isFirstEnter) {
      router.push({ name: ROUTES.GUIDE })
    } else {
      router.push({ name: ROUTES.HOME, query: { channelCode } })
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
      canInstall.value = false
      return
    }

    // Set up installation prompt listener
    const handleBeforeInstallPrompt = e => {
      // 只处理真实的安装事件
      if (e.isTrusted) {
        console.log('Caught beforeinstallprompt event:', e)
        e.preventDefault()
        deferredPromptEvent.value = e
        canInstall.value = true
      }
    }

    // Set up installation success listener
    const handleAppInstalled = event => {
      console.log('PWA was installed')
      // showToast('App installed successfully!')
      canInstall.value = false
      deferredPromptEvent.value = null
      const isPwaPath = window.location.pathname.includes('/pwa')
      router.push({ name: ROUTES.HOME, query: isPwaPath ? { pwa: true } : undefined })
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    window.addEventListener('appinstalled', handleAppInstalled)

    // Check if PWA installation is supported
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .getRegistration()
        .then(registration => {
          if (registration?.waiting || registration?.active) {
            console.log('Service worker is ready')
            canInstall.value = true
          }
        })
        .catch(err => console.error('Service worker check failed:', err))
    }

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
