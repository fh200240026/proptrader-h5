<template>
  <div class="pc-mobile-wrapper">
    <!-- PC端背景 -->
    <div v-if="isPCDevice" class="pc-background"></div>

    <!-- PC端容器 -->
    <div v-if="isPCDevice" class="pc-mobile-container" ref="containerRef">
      <div class="mobile-screen">
        <!-- 使用iframe显示移动端内容 -->
        <iframe
          ref="mobileIframe"
          :src="iframeSrc"
          class="mobile-iframe"
          frameborder="0"
          scrolling="auto"
          allowfullscreen
          @load="handleIframeLoad"
        ></iframe>
      </div>
    </div>

    <!-- 移动端直接显示 -->
    <div v-else class="mobile-direct">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'

// 设备检测
const isPCDevice = ref(false)
const containerRef = ref(null)
const mobileIframe = ref(null)

// 计算iframe的src地址
const iframeSrc = computed(() => {
  if (!isPCDevice.value) return ''

  // 获取当前页面的URL，并添加移动端标识参数
  const currentUrl = new URL(window.location.href)
  currentUrl.searchParams.set('mobile-view', 'true')
  currentUrl.searchParams.set('iframe-mode', 'true')

  return currentUrl.toString()
})

// 检测设备是否为PC端
const detectDevice = () => {
  const userAgent = navigator.userAgent.toLowerCase()

  // 检查是否是iframe模式
  const urlParams = new URLSearchParams(window.location.search)
  const isMobileView = urlParams.get('mobile-view') === 'true'
  const isIframeMode = urlParams.get('iframe-mode') === 'true'

  // 如果是iframe模式，强制显示为移动端
  if (isMobileView || isIframeMode) {
    isPCDevice.value = false
    return
  }

  // 移动设备标识
  const mobileDevices = [
    'iphone',
    'ipad',
    'ipod',
    'android',
    'blackberry',
    'mini',
    'windows ce',
    'palm',
    'mobile',
    'webos'
  ]

  // 检查是否包含移动设备标识
  const isMobile = mobileDevices.some(device => userAgent.includes(device))

  // 综合判断：不是移动设备
  isPCDevice.value = !isMobile

  // 为body添加类名
  if (isPCDevice.value) {
    document.body.classList.add('is-pc-container')
    // 重写window对象
    overrideWindowMethods()
  } else {
    document.body.classList.remove('is-pc-container')
    // 恢复window对象
    restoreWindowMethods()
  }
}

// 原始window对象备份
let originalWindow = null
let originalDescriptors = null

// 重写window对象方法（仅用于PC端主页面）
const overrideWindowMethods = () => {
  if (originalWindow) return

  // 备份原始属性描述符
  originalDescriptors = {
    innerWidth: Object.getOwnPropertyDescriptor(window, 'innerWidth') || {
      value: window.innerWidth,
      writable: true,
      configurable: true
    },
    innerHeight: Object.getOwnPropertyDescriptor(window, 'innerHeight') || {
      value: window.innerHeight,
      writable: true,
      configurable: true
    },
    outerWidth: Object.getOwnPropertyDescriptor(window, 'outerWidth') || {
      value: window.outerWidth,
      writable: true,
      configurable: true
    },
    outerHeight: Object.getOwnPropertyDescriptor(window, 'outerHeight') || {
      value: window.outerHeight,
      writable: true,
      configurable: true
    },
    screen: Object.getOwnPropertyDescriptor(window, 'screen') || {
      value: window.screen,
      writable: true,
      configurable: true
    }
  }

  // 备份原始值
  originalWindow = {
    innerWidth: window.innerWidth,
    innerHeight: window.innerHeight,
    outerWidth: window.outerWidth,
    outerHeight: window.outerHeight,
    screen: { ...window.screen }
  }

  // 重写属性 - 让主页面认为窗口是375x812
  Object.defineProperty(window, 'innerWidth', {
    get: () => 375,
    configurable: true
  })

  Object.defineProperty(window, 'innerHeight', {
    get: () => 812,
    configurable: true
  })

  Object.defineProperty(window, 'outerWidth', {
    get: () => 375,
    configurable: true
  })

  Object.defineProperty(window, 'outerHeight', {
    get: () => 812,
    configurable: true
  })

  Object.defineProperty(window, 'screen', {
    get: () => ({
      width: 375,
      height: 812,
      availWidth: 375,
      availHeight: 812,
      colorDepth: originalWindow?.screen?.colorDepth || 24,
      pixelDepth: originalWindow?.screen?.pixelDepth || 24
    }),
    configurable: true
  })
}

// 恢复window对象方法
const restoreWindowMethods = () => {
  if (!originalWindow || !originalDescriptors) return

  // 保存原始值的副本，避免在清空变量后getter函数报错
  const savedOriginal = {
    innerWidth: originalWindow.innerWidth,
    innerHeight: originalWindow.innerHeight,
    outerWidth: originalWindow.outerWidth,
    outerHeight: originalWindow.outerHeight,
    screen: originalWindow.screen
  }

  try {
    // 尝试恢复原始属性描述符
    if (originalDescriptors.innerWidth.value !== undefined) {
      // 如果原始是值属性，直接设置值
      Object.defineProperty(window, 'innerWidth', originalDescriptors.innerWidth)
    } else {
      // 如果原始是getter，使用保存的值创建新的getter
      Object.defineProperty(window, 'innerWidth', {
        get: () => savedOriginal.innerWidth,
        configurable: true
      })
    }

    if (originalDescriptors.innerHeight.value !== undefined) {
      Object.defineProperty(window, 'innerHeight', originalDescriptors.innerHeight)
    } else {
      Object.defineProperty(window, 'innerHeight', {
        get: () => savedOriginal.innerHeight,
        configurable: true
      })
    }

    if (originalDescriptors.outerWidth.value !== undefined) {
      Object.defineProperty(window, 'outerWidth', originalDescriptors.outerWidth)
    } else {
      Object.defineProperty(window, 'outerWidth', {
        get: () => savedOriginal.outerWidth,
        configurable: true
      })
    }

    if (originalDescriptors.outerHeight.value !== undefined) {
      Object.defineProperty(window, 'outerHeight', originalDescriptors.outerHeight)
    } else {
      Object.defineProperty(window, 'outerHeight', {
        get: () => savedOriginal.outerHeight,
        configurable: true
      })
    }

    if (originalDescriptors.screen.value !== undefined) {
      Object.defineProperty(window, 'screen', originalDescriptors.screen)
    } else {
      Object.defineProperty(window, 'screen', {
        get: () => savedOriginal.screen,
        configurable: true
      })
    }
  } catch (e) {
    console.warn('Failed to restore window properties:', e)

    // 如果恢复描述符失败，尝试删除属性让浏览器使用默认行为
    try {
      delete window.innerWidth
      delete window.innerHeight
      delete window.outerWidth
      delete window.outerHeight
      delete window.screen
    } catch (deleteError) {
      console.warn('Failed to delete window properties:', deleteError)
    }
  }

  originalWindow = null
  originalDescriptors = null
}

// 设置iframe样式
const setupIframe = () => {
  if (!mobileIframe.value) return

  const iframe = mobileIframe.value

  // 监听iframe加载完成
  iframe.onload = () => {
    try {
      const iframeDoc = iframe.contentDocument || iframe.contentWindow.document

      // 设置iframe内容的viewport
      let viewportMeta = iframeDoc.querySelector('meta[name="viewport"]')
      if (viewportMeta) {
        viewportMeta.setAttribute(
          'content',
          'width=375, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no, viewport-fit=cover'
        )
      }

      // 设置iframe内容的样式
      const style = iframeDoc.createElement('style')
      style.textContent = `
        html, body {
          width: 375px !important;
          height: 812px !important;
          overflow-x: hidden !important;
          margin: 0 !important;
          padding: 0 !important;
        }
        
        #app {
          width: 375px !important;
          height: 812px !important;
        }
      `
      iframeDoc.head.appendChild(style)
    } catch (e) {
      console.warn('Unable to access iframe content:', e)
    }
  }
}

// 处理 iframe 加载完成事件
const handleIframeLoad = () => {
  if (!mobileIframe.value) return

  try {
    const iframe = mobileIframe.value
    const iframeWindow = iframe.contentWindow

    // 监听 iframe 内部的 popstate 事件
    iframeWindow.addEventListener('popstate', () => {
      syncIframeUrl()
    })

    // 监听 iframe 内部的点击事件，用于捕获导航变化
    iframeWindow.document.addEventListener('click', () => {
      // 使用 setTimeout 确保在导航完成后同步 URL
      setTimeout(() => {
        syncIframeUrl()
      }, 100)
    })

    setupIframe()
  } catch (e) {
    console.warn('Unable to access iframe content:', e)
  }
}

// 同步 iframe URL 到外层浏览器
const syncIframeUrl = () => {
  if (!mobileIframe.value) return

  try {
    const iframeHash = mobileIframe.value.contentWindow.location.hash
    const currentHash = window.location.hash

    // 如果 hash 有变化，则更新外层浏览器的 URL
    if (iframeHash !== currentHash) {
      window.history.replaceState(null, '', iframeHash)
    }
  } catch (e) {
    console.warn('Failed to sync URL:', e)
  }
}

// 窗口大小变化处理
const handleResize = () => {
  detectDevice()
}

onMounted(() => {
  detectDevice()

  if (isPCDevice.value) {
    // 延迟设置iframe，确保DOM渲染完成
    setTimeout(() => {
      setupIframe()
    }, 100)
  }

  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  document.body.classList.remove('is-pc-container')
  restoreWindowMethods()
})
</script>

<style lang="scss" scoped>
.pc-mobile-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

// PC端背景
.pc-background {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
}

// PC端容器
.pc-mobile-container {
  z-index: 1;
  width: calc(100vh * 375 / 812);
  height: 100vh;
  background-color: #fff;
  overflow: hidden;

  // 当屏幕高度不够时，按比例缩放
  //   @media (height <= 900px) {
  //     width: calc(85vh * 375 / 812);
  //     height: 85vh;
  //   }
}

// 移动端屏幕区域
.mobile-screen {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-color: #fff;
}

// iframe样式
.mobile-iframe {
  width: 100%;
  height: 100%;
  border: none;
  background-color: #fff;
}

// 移动端直接显示
.mobile-direct {
  width: 100%;
  height: 100%;
}
</style>

<style lang="scss">
// 全局样式：PC端时的body样式
body.is-pc-container {
  overflow: hidden;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

// iframe模式下的样式
body.iframe-mode {
  width: 375px !important;
  height: 812px !important;
  overflow-x: hidden !important;

  #app {
    width: 375px !important;
    height: 812px !important;
  }
}
</style>
