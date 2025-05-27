<template>
  <div class="mt5-con">
    <div class="text-con">
      <div class="title">{{ $t('TRADING.MT5.TITLE') }}</div>
      <div class="info" v-html="$t('TRADING.MT5.INFO')"></div>
      <div class="btn-group">
        <div class="btn-item" @click="handleDownload('windows')">
          <img class="icon" src="@/assets/images/pc/trading/window.png" alt="" />
          <div class="btn-info">
            <div>{{ $t('TRADING.MT5.DOWNLOAD') }}</div>
            <div class="playment">For Windows</div>
          </div>
        </div>
        <div class="btn-item" @click="handleDownload('mac')">
          <img class="icon apple" src="@/assets/images/pc/trading/apple.png" alt="" />
          <div class="btn-info">
            <div>{{ $t('TRADING.MT5.DOWNLOAD') }}</div>
            <div class="playment">For MacOs</div>
          </div>
        </div>
        <div class="btn-item" @click="handleDownload('android')">
          <img class="icon" src="@/assets/images/pc/trading/apk.png" alt="" />
          <div class="btn-info">
            <div>{{ $t('TRADING.MT5.DOWNLOAD') }}</div>
            <div class="playment">Android APK</div>
          </div>
        </div>
        <div class="btn-item" @click="handleDownload('ios')">
          <img class="icon apple" src="@/assets/images/pc/trading/ios.png" alt="" />
          <div class="btn-info">
            <div>{{ $t('TRADING.MT5.DOWNLOAD') }}</div>
            <div class="playment">For IOS</div>
          </div>
        </div>
      </div>
    </div>
    <img class="mt5-img" src="@/assets/images/pc/trading/mt5.png" alt="" />
  </div>
  <div class="mt5-card-iist">
    <div class="mt5-card">
      <div>
        <img class="icon" src="@/assets/images/pc/trading/card-1.png" alt="" />
      </div>
      <div>{{ $t('TRADING.MT5.CARD_1') }}</div>
    </div>
    <div class="mt5-card">
      <div>
        <img class="icon" src="@/assets/images/pc/trading/card-2.png" alt="" />
      </div>
      <div>{{ $t('TRADING.MT5.CARD_2') }}</div>
    </div>
    <div class="mt5-card">
      <div>
        <img class="icon" src="@/assets/images/pc/trading/card-3.png" alt="" />
      </div>
      <div>{{ $t('TRADING.MT5.CARD_3') }}</div>
    </div>
    <div class="mt5-card">
      <div>
        <img class="icon" src="@/assets/images/pc/trading/card-4.png" alt="" />
      </div>
      <div>{{ $t('TRADING.MT5.CARD_4') }}</div>
    </div>
  </div>
</template>

<script setup>
import { useDownloadStore } from '@/stores/download'

const downloadStore = useDownloadStore()

// 获取下载链接
onMounted(async () => {
  try {
    await downloadStore.fetchDownloadLinks()
  } catch (error) {
    console.error('Failed to fetch download links:', error)
    showToast({
      message: t('ERRORS.FETCH_DOWNLOAD_LINKS'),
      position: 'middle'
    })
  }
})

const handleDownload = async platform => {
  const link = {
    windows: downloadStore.downloadLinks.windows,
    mac: downloadStore.downloadLinks.mac,
    android: downloadStore.downloadLinks.android,
    ios: downloadStore.downloadLinks.ios
  }[platform]

  if (link) {
    try {
      await asyncWindowOpen(link)
    } catch (error) {
      console.error('Failed to open download link:', error)
      showToast({
        message: t('ERRORS.OPEN_DOWNLOAD_LINK'),
        position: 'middle'
      })
    }
  } else {
    showToast({
      message: t('ERRORS.DOWNLOAD_LINK_NOT_AVAILABLE'),
      position: 'middle'
    })
  }
}
</script>

<style lang="scss" scoped>
.mt5-con {
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  gap: 40px;
  padding: 40px;
  .text-con {
    flex: 1;
    .title {
      font-size: 40px;
      font-weight: bold;
      line-height: 1.2;
      margin-bottom: 32px;
    }
    .info {
      font-size: 18px;
      line-height: 21px;
      margin-bottom: 50px;
    }
    .btn-group {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 20px;
      .btn-item {
        height: 56px;
        border: 1px solid #fff;
        border-radius: 8px;
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.3s;
        .icon {
          width: 26px;
          margin-right: 16.5px;
          &.apple {
            width: auto;
            height: 36px;
            margin-right: 9.5px;
          }
        }
        .btn-info {
          font-size: 13px;
          line-height: 1.2;
          margin-bottom: 2.8px;
          .playment {
            font-size: 20px;
            font-weight: 500;
          }
        }
        &:hover {
          color: $primary-color;
          border-color: $primary-color;
        }
      }
    }
  }
  .mt5-img {
    width: 522px;
  }
}
.mt5-card-iist {
  margin-top: 64px;
  display: flex;
  align-items: center;
  gap: 20px;
  .mt5-card {
    flex: 1;
    border: 0.5px solid #57708f;
    border-radius: 12px;
    background: linear-gradient(141deg, #194a53 21%, #001821 89%);
    padding: 24px 24px 32px;
    font-size: 24px;
    font-weight: 500;
    line-height: 28px;
    .icon {
      width: 36px;
      margin-bottom: 32px;
    }
  }
}
</style>
