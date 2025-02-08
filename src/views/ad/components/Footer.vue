<template>
  <footer class="footer">
    <div class="footer-content">
      <!-- Main Links Section -->
      <div class="main-links">
        <section class="link-group">
          <span class="group-title">Google Play</span>
          <a href="javascript:void(0)" class="footer-link" @click="handleInstall">
            <p>Play Pass</p>
          </a>
          <a href="javascript:void(0)" class="footer-link" @click="handleInstall">
            <p>Play Points</p>
          </a>
          <a href="javascript:void(0)" class="footer-link" @click="handleInstall">
            <p>Gift card</p>
          </a>
          <a href="javascript:void(0)" class="footer-link" @click="handleInstall">
            <p>Redeem</p>
          </a>
          <a href="javascript:void(0)" class="footer-link" @click="handleInstall">
            <p>Refund Policy</p>
          </a>
        </section>

        <section class="link-group">
          <span class="group-title">Children and family</span>
          <a href="javascript:void(0)" class="footer-link" @click="handleInstall">
            <p>Guide for parents</p>
          </a>
          <a href="javascript:void(0)" class="footer-link" @click="handleInstall">
            <p>Family sharing feature</p>
          </a>
        </section>
      </div>

      <!-- Bottom Links Section -->
      <div class="bottom-links">
        <div class="link-item">
          <a
            href="https://play.google.com/intl/en-US/about/play-terms/index.html"
            target="_blank"
            class="footer-link"
          >
            <p>Terms of Service</p>
          </a>
        </div>
        <div class="link-item">
          <a href="https://policies.google.com/privacy" target="_blank" class="footer-link">
            <p>Privacy</p>
          </a>
        </div>
        <div class="link-item">
          <a
            href="https://support.google.com/googleplay/?p=about_play"
            target="_blank"
            class="footer-link"
          >
            <p>About Google Play</p>
          </a>
        </div>
        <div class="link-item">
          <a href="https://developer.android.com/index.html" target="_blank" class="footer-link">
            <p>Developer</p>
          </a>
        </div>
        <div class="link-item">
          <a href="https://store.google.com/?playredirect=true" target="_blank" class="footer-link">
            <p>Google Store</p>
          </a>
        </div>
        <div class="link-item gst-notice">All prices are inclusive of GST.</div>
      </div>
    </div>
    <InstallPWAButton ref="installPwa" v-show="false" />
  </footer>
</template>

<script setup>
import { ref, computed } from 'vue'
import { showToast } from 'vant'
import { getAppDownloadLinkApi } from '@/server/api/get-app-download-link'
import { saveProBurialPointLogApi } from '@/server/api/save-pro-burial-point-log'
import { asyncWindowOpen } from '@/utils/window-utils'
import { TEXTS } from '@/constants/texts'
import { getDeviceId } from '@/utils/device'
import InstallPWAButton from '@/components/common/InstallPWAButton.vue'
import { useAppsFlyerStore } from '@/stores/appsFlyer'
import { POINT_TYPE, EVENT_TYPE_MAP } from '@/constants/enums'

const downloadLink = ref('')
const isInstalling = ref(false)
const installPwa = ref()
const isPwaPath = computed(() => window.location.pathname.includes('/pwa'))
const { isApp } = useAppsFlyerStore()

// 获取渠道码
const getChannelCode = () => {
  const queryChannelCode = window.location.href
    .split('channelCode=')[1]
    ?.split?.('&')[0]
    ?.split?.('#/')[0]
  if (queryChannelCode) {
    return queryChannelCode
  }

  // 如果 URL 参数中没有，则检查路径中是否包含 channelCode
  const match = window.location.pathname.match(/\/ad\/channelCode=([^/]+)/)
  return match ? match[1] : 'prop'
}

// 获取下载链接
const fetchDownloadLink = async () => {
  try {
    const channelCode = getChannelCode()
    const { data } = await getAppDownloadLinkApi({
      proChannelCode: channelCode
    })
    downloadLink.value = data
  } catch (error) {
    console.error('Failed to fetch download link:', error)
    showToast(TEXTS.AD.ERRORS.FETCH_FAILED)
  }
}

// 保存埋点日志
const saveProBurialPointLog = async pointType => {
  try {
    const channelCode = getChannelCode()
    await saveProBurialPointLogApi({
      deviceId: await getDeviceId(),
      proChannelCode: channelCode,
      pointType,
      type: EVENT_TYPE_MAP[pointType],
      deviceType: isApp ? 1 : 0 // 根据 isApp 判断设备类型: 1-安卓 0-h5
    })
  } catch (error) {
    console.error('Failed to save burial point log:', error)
    // 埋点错误不需要提示给用户
  }
}

// 安装按钮点击处理
const handleInstall = async () => {
  if (isInstalling.value) return

  try {
    isInstalling.value = true
    // 安装按钮点击埋点
    await saveProBurialPointLog(POINT_TYPE.INSTALL)

    if (isPwaPath.value) {
      // PWA 安装逻辑
      installPwa.value?.handleInstallPWA()
    } else {
      // 普通下载逻辑
      if (downloadLink.value) {
        asyncWindowOpen(downloadLink.value, false)
      } else {
        // 如果缓存的链接不存在,重新获取一次
        await fetchDownloadLink()
        if (downloadLink.value) {
          asyncWindowOpen(downloadLink.value, false)
        } else {
          console.error('Download link not available')
          showToast(TEXTS.AD.ERRORS.LINK_NOT_AVAILABLE)
        }
      }
    }
  } catch (error) {
    console.error('Failed to handle download:', error)
    showToast(TEXTS.AD.ERRORS.HANDLE_FAILED)
  } finally {
    setTimeout(() => {
      isInstalling.value = false
    }, 1000)
  }
}
</script>

<style lang="scss" scoped>
.footer {
  padding: 40px 0 20px;
  color: rgb(32 33 36);
  contain: style;
  font-size: 14px;
  line-height: 1;
  border-top: 1px solid rgb(218 220 224);

  .footer-content {
    max-width: 1400px;
    margin: 0 auto;
    font-size: 0.875rem;
  }

  .main-links {
    display: flex;
    flex-wrap: wrap;
    gap: 32px;
    margin-bottom: 32px;

    .link-group {
      min-width: 200px;

      .group-title {
        display: block;
        color: rgb(95 99 104);
        font-size: 0.875rem;
        font-weight: 500;
        margin-bottom: 16px;
      }

      .footer-link {
        display: block;
        padding: 8px 0;
        color: rgb(95 99 104);
        text-decoration: none;

        p {
          margin: 0;
          line-height: 1.5;
        }

        &:hover {
          text-decoration: underline;
        }
      }
    }
  }

  .bottom-links {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
    align-items: center;
    padding-top: 24px;
    font-size: 0.75rem;

    .link-item {
      .footer-link {
        color: rgb(95 99 104);
        text-decoration: none;

        p {
          margin: 0;
          line-height: 1.5;
        }

        &:hover {
          text-decoration: underline;
        }
      }
    }

    .gst-notice {
      color: rgb(95 99 104);
    }
  }
}
</style>
