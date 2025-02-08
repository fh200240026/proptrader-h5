<template>
  <div class="app-store">
    <div class="app-header">
      <div class="app-header-content">
        <!-- 应用信息区域 -->
        <div class="app-info-container">
          <!-- 右侧图标 -->
          <div class="app-icon-wrapper">
            <img
              :src="appIcon"
              class="app-icon primary"
              aria-hidden="true"
              alt="Icon image"
              itemprop="image"
            />
            <img :src="appIcon" class="app-icon secondary" aria-hidden="true" />
          </div>

          <!-- 左侧内容 -->
          <div class="app-details">
            <!-- 标题和开发者 -->
            <div class="app-title-group">
              <img
                :src="appIcon"
                class="app-icon mobile"
                aria-hidden="true"
                alt="Icon image"
                itemprop="image"
              />
              <div class="app-title-wrapper">
                <h1 class="app-title" itemprop="name">Vebson Prop</h1>
                <div class="developer-wrapper">
                  <div class="developer-name">
                    <span>In-app purchases</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- 统计信息 -->
            <div class="app-stats">
              <div class="stats-container">
                <div class="stats-list">
                  <!-- 评分 -->
                  <div class="stat-item">
                    <div class="stat-main">
                      <div itemprop="starRating">
                        <div class="rating-score" aria-label="Rated 4.9 out of 5 stars">
                          4.8
                          <div
                            class="star-button"
                            role="button"
                            tabindex="0"
                            aria-label="More info about this content rating"
                          >
                            <van-icon name="star" size="12px" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="stat-sub">7K reviews</div>
                  </div>

                  <!-- 下载量 -->
                  <div class="stat-item">
                    <div class="stat-main">100000+</div>
                    <div class="stat-sub">downloads</div>
                  </div>

                  <!-- 分级信息 -->
                  <div class="stat-item">
                    <div class="stat-main">
                      <img
                        src="@/assets/images/ad/free_assortment_info.gif"
                        class="rating-icon"
                        alt="Content Classification"
                        itemprop="image"
                      />
                    </div>
                    <div class="stat-sub">
                      <span itemprop="contentRating">
                        <span>free assortment</span>
                      </span>
                      <div
                        class="info-button"
                        role="button"
                        tabindex="0"
                        aria-label="More info about this content rating"
                      >
                        <van-icon name="info-o" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 按钮组 -->
        <div class="action-group">
          <div class="primary-actions">
            <!-- 安装按钮 -->
            <div class="install-button-wrapper">
              <div class="install-button-container">
                <div class="button-wrapper">
                  <div class="touch-target" data-is-touch-wrapper="true">
                    <button
                      class="button install-btn"
                      :class="{ 'is-loading': isInstalling }"
                      :disabled="isInstalling"
                      @click="handleInstall"
                    >
                      <van-loading v-if="isInstalling" type="spinner" size="20px" color="#fff" />
                      <span v-else class="button-text" aria-hidden="true">
                        <meta itemprop="price" content="0" />
                        Install
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 分享和收藏按钮 -->
          <div class="secondary-actions">
            <!-- 分享按钮 -->
            <div class="share-button-wrapper">
              <div class="button-wrapper">
                <div class="touch-target" data-is-touch-wrapper="true">
                  <button class="button share-btn" aria-label="Share">
                    <span class="button-icon" aria-hidden="true">
                      <svg class="share-icon" width="24" height="24" viewBox="0 0 24 24">
                        <path
                          d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"
                        ></path>
                      </svg>
                    </span>
                    <span class="share-btn-text" aria-hidden="true">To share</span>
                  </button>
                </div>
              </div>
            </div>

            <!-- 收藏按钮 -->
            <div class="wishlist-button-wrapper">
              <div class="button-wrapper">
                <div class="touch-target" data-is-touch-wrapper="true">
                  <button
                    class="button wishlist-btn"
                    disabled
                    aria-label="Add to Wishlist in Nigeria"
                  >
                    <span class="button-icon" aria-hidden="true">
                      <svg class="wishlist-icon" width="24" height="24" viewBox="0 0 24 24">
                        <path
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                          d="M7 3H17C18.1045 3 19 3.8955 19 5V21L12 18L5 21L5.01075 5C5.01075 3.8955 5.8965 3 7 3ZM12 15.824L17 18V5H7V18L12 15.824ZM13 7V9H15V11H13V13H11V11H9V9H11V7H13Z"
                        ></path>
                      </svg>
                    </span>
                    <span class="wishlist-btn-text" aria-hidden="true">Add to Wishlist</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <InstallPWAButton ref="installPwa" v-show="false" />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { showToast } from 'vant'
import { getAppDownloadLinkApi } from '@/server/api/get-app-download-link'
import { saveProBurialPointLogApi } from '@/server/api/save-pro-burial-point-log'
import { asyncWindowOpen } from '@/utils/window-utils'
import { TEXTS } from '@/constants/texts'
import { getDeviceId } from '@/utils/device'
import ClipboardJS from 'clipboard'
import appIcon from '@/assets/images/ad/app_icon.png'
import InstallPWAButton from '@/components/common/InstallPWAButton.vue'
import { useAppsFlyerStore } from '@/stores/appsFlyer'
import { POINT_TYPE, EVENT_TYPE_MAP } from '@/constants/enums'

// 应用图标
const downloadLink = ref('')
const isInstalling = ref(false)
const installPwa = ref()
const isPwaPath = computed(() => window.location.pathname.includes('/pwa'))
const { isApp } = useAppsFlyerStore()
const clipboard = ref(null)

onMounted(async () => {
  await fetchDownloadLink()
  initClipboard()
  // 页面访问埋点
  await saveProBurialPointLog(POINT_TYPE.VISIT)
})

onUnmounted(() => {
  // 销毁剪贴板实例
  if (clipboard.value) {
    clipboard.value.destroy()
    clipboard.value = null
  }
})

// 初始化剪贴板
const initClipboard = () => {
  // 确保之前的实例被销毁
  if (clipboard.value) {
    clipboard.value.destroy()
  }

  clipboard.value = new ClipboardJS('.share-btn', {
    text: () => {
      const channelCode = getChannelCode()
      const isPwaPath = window.location.pathname.includes('/pwa')
      return `https://vproptrader.com/ad${isPwaPath ? '/pwa' : ''}?channelCode=${channelCode}`
    }
  })

  clipboard.value.on('success', async () => {
    showToast('Copied successfully')
    // 分享按钮点击埋点
    await saveProBurialPointLog(POINT_TYPE.SHARE)
  })

  clipboard.value.on('error', () => {
    showToast('Copy failed, please try again')
  })
}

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
.app-store {
  background: #fff;

  @media (width >= 600px) {
    margin-bottom: 50px;
  }

  .app-header {
    margin-top: 50px;
    background: #fff;
    border-radius: 8px;

    .app-header-content {
      @media (width >= 838px) {
        display: flex;
        flex-direction: column;
        gap: 24px;
      }
    }

    .app-info-container {
      height: 150px;

      @media (width >= 838px) {
        display: flex;
        flex-direction: row-reverse;
        gap: 32px;
        height: 120px;
      }
    }

    .app-icon-wrapper {
      width: 180px;
      height: 180px;
      flex-shrink: 0;

      @media (width >= 1280px) {
        width: 240px;
        height: 240px;
      }

      @media (width <= 838px) {
        display: none;
      }

      .app-icon {
        width: 100%;
        height: 100%;
        border-radius: 24px;
        object-fit: cover;
        box-shadow:
          0 1px 2px rgb(0 0 0 / 10%),
          0 2px 6px rgb(0 0 0 / 6%);

        &.secondary {
          display: none;
        }
      }
    }

    .app-details {
      flex: 1;
      min-width: 0;
    }

    .app-title-group {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      margin-bottom: 24px;

      @media (width >= 838px) {
        margin-bottom: 32px;
      }

      .app-icon.mobile {
        width: 72px;
        height: 72px;
        border-radius: 12px;
        box-shadow:
          0 1px 2px rgb(0 0 0 / 10%),
          0 2px 6px rgb(0 0 0 / 6%);

        @media (width >= 838px) {
          display: none;
        }
      }

      .app-title-wrapper {
        display: flex;
        flex-direction: column;
        gap: 8px;

        @media (width >= 838px) {
          gap: 12px;
        }
      }

      .app-title {
        margin: 0;
        color: rgb(32 33 36);
        font-size: 4rem;
        font-weight: 500;
        line-height: 40px;

        @media (width <= 1280px) {
          font-size: 2.75rem;
        }

        @media (width <= 600px) {
          font-size: 1.5rem;
          line-height: 32px;
        }
      }

      .developer-wrapper {
        @media (width >= 838px) {
          margin: 10px 0 0 10px;
        }

        .developer-name {
          color: #01875f;
          font-size: 1rem;
          font-weight: 500;

          @media (width >= 838px) {
            font-size: 1.125rem;
            line-height: 1.5;
          }

          &:hover {
            text-decoration: underline;
            cursor: pointer;
          }
        }
      }
    }

    .app-stats {
      .stats-list {
        display: flex;
        justify-content: space-around;

        // margin-left: -20px;

        @media (width >= 600px) {
          justify-content: start;
          margin-top: 24px;
          max-width: 330px;
        }

        @media (width < 320px) {
          justify-content: start;
        }
      }
    }

    .stat-item {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;

      &:nth-child(1) {
        position: relative;
        flex: 1.2;

        &::before {
          content: '';
          position: absolute;
          top: calc(50% - 12px);
          right: 0;
          display: block;
          width: 1px;
          height: 24px;
          background-color: rgb(232 234 237);
        }
      }

      &:nth-child(2) {
        position: relative;
        flex: 1.2;

        &::before {
          content: '';
          position: absolute;
          top: calc(50% - 12px);
          right: 0;
          display: block;
          width: 1px;
          height: 24px;
          background-color: rgb(232 234 237);
        }
      }

      &:nth-child(3) {
        flex: 2;
      }

      .stat-main {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 4px;
        color: rgb(32 33 36);
        font-size: 14px;
        font-weight: 500;

        .rating-score {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 4px;
          font-size: 14px;

          .star-button {
            cursor: pointer;

            * {
              font-family: var(--van-icon-font-family, 'vant-icon');
            }
          }
        }

        .rating-icon {
          width: 16px;
          height: 16px;
        }
      }

      .stat-sub {
        display: flex;
        align-items: center;
        color: rgb(95 99 104);
        font-size: 12px;
        margin-top: 4px;
        gap: 4px;

        .info-button {
          cursor: pointer;

          * {
            font-family: var(--van-icon-font-family, 'vant-icon');
          }
        }
      }
    }

    .action-group {
      margin-top: 32px;

      @media (width >= 600px) {
        display: flex;
        margin-top: 48px;
      }

      .primary-actions {
        margin-bottom: 10px;

        @media (width >= 600px) {
          margin-bottom: 16px;
        }
      }

      .button {
        height: 56px;
        padding: 0 24px;
        border: none;
        border-radius: 28px;
        font-size: 16px;
        font-weight: 500;
        cursor: pointer;

        &.install-btn {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 200px;
          height: 44px;
          background: #01875f;
          color: white;
          font-size: 0.875rem;
          border-radius: 8px;
          transition: background-color 0.2s;

          &:disabled {
            opacity: 0.7;
            cursor: not-allowed;
          }

          &.is-loading {
            background: #01875f;
          }

          @media (width <= 838px) {
            width: 160px;
          }

          @media (width <= 600px) {
            width: 100%;
            height: 36px;
          }

          &:hover:not(:disabled) {
            background: #015c41;
          }
        }

        &.share-btn,
        &.wishlist-btn {
          display: flex;
          align-items: center;
          background: transparent;
          color: #01875f;
          font-size: 14px;
          gap: 8px;

          .share-icon {
            fill: #01875f;
            stop-color: #01875f;
          }

          .wishlist-icon {
            fill: rgb(154 160 166);
            stop-color: rgb(154 160 166);
          }

          .wishlist-btn-text {
            color: rgb(60 64 67 / 38%);
          }

          &:hover:not(:disabled) {
            background: rgb(26 115 232 / 4%);
          }

          &:disabled {
            color: #5f6368;
            cursor: not-allowed;
          }
        }
      }

      .secondary-actions {
        display: flex;
        justify-content: space-between;
      }
    }
  }
}
</style>
