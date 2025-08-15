<template>
  <div class="download-page">
    <sub-page-layout :title="t('DOWNLOAD.TITLE')">
      <div class="download-container">
        <div class="tabs-container">
          <div
            class="tab"
            :class="{ active: activeTab === 'vprop' }"
            @click="() => (activeTab = 'vprop')"
          >
            V Prop Trader App
          </div>
          <!-- <div
            class="tab"
            :class="{ active: activeTab === 'mt5' }"
            @click="() => (activeTab = 'mt5')"
          >
            MT5
          </div> -->
          <div
            class="tab"
            :class="{ active: activeTab === 'fortex' }"
            @click="() => (activeTab = 'fortex')"
          >
            Fortex
          </div>
        </div>

        <div v-if="activeTab === 'vprop'" class="tab-content vprop-content" key="vprop">
          <div class="content-wrapper">
            <!-- <div class="download-section" v-pseudo-class:before="'gradient-border-3_2'">
              <div class="title">{{ t('DOWNLOAD.VPROP.DOWNLOAD_THE_APP') }}</div>
              <div class="subtitle">{{ t('DOWNLOAD.VPROP.RUN_MORE_STABLY') }}</div>
              <van-button class="download-btn-vprop" @click="downloadVpropApp">
                {{ t('DOWNLOAD.VPROP.DOWNLOAD') }}
              </van-button>
            </div> -->
            <div class="download-platforms-wrapper">
              <DownloadPlatforms />
            </div>
            <div class="operation-tips-section" v-pseudo-class:before="'gradient-border-3_2'">
              <div class="title">{{ t('DOWNLOAD.VPROP.OPERATION_TIPS') }}</div>
              <div class="faq-list">
                <div
                  v-for="(section, sectionIndex) in faqSections"
                  :key="sectionIndex"
                  class="faq-section"
                >
                  <!-- <div class="section-title">{{ section.faqType }}</div> -->
                  <div class="question-list">
                    <div
                      v-for="(item, itemIndex) in section.list"
                      :key="itemIndex"
                      class="question-item"
                      @click="handleQuestionClick(section, item)"
                    >
                      <div class="question-arrow" />
                      <div class="question-text" v-html="item.question" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="tab-content" :key="activeTab">
          <div class="content-wrapper">
            <div class="content-body">
              <img :src="currentTab.image" alt="platform" class="platform-image" />
              <div class="description-box">
                <p class="description">{{ currentTab.description }}</p>
              </div>
            </div>

            <div class="download-buttons">
              <van-button class="download-btn" @click="handleDownload('android')">
                <div class="download-btn-content">
                  <img
                    src="@/assets/images/download/download-icon-android.png"
                    alt="android"
                    class="btn-icon"
                  />
                  <p>{{ t('DOWNLOAD.BUTTONS.ANDROID') }}</p>
                </div>
              </van-button>
              <van-button class="download-btn" @click="handleDownload('ios')">
                <div class="download-btn-content">
                  <img
                    src="@/assets/images/download/download-icon-ios.png"
                    alt="ios"
                    class="btn-icon"
                  />
                  <p>{{ t('DOWNLOAD.BUTTONS.IOS') }}</p>
                </div>
              </van-button>
              <van-button class="download-btn" @click="handleDownload('web')">
                <div class="download-btn-content">
                  <img
                    src="@/assets/images/download/download-icon-web.png"
                    alt="web"
                    class="btn-icon"
                  />
                  <p>{{ t('DOWNLOAD.BUTTONS.WEB_TRADING') }}</p>
                </div>
              </van-button>
            </div>
          </div>
        </div>
      </div>
    </sub-page-layout>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import DownloadPlatforms from '@/views/home/main/components/DownloadPlatforms.vue'
import imgMt5 from '@/assets/images/download/download-background-mt5.png'
import imgFortex from '@/assets/images/download/download-background-fortex.png'
import { showToast } from 'vant'
import { DOWNLOAD_LINKS } from '@/config/download-links'
import { getFaqListApi } from '@/server/api/faq-list.js'
import { useRouter } from 'vue-router'
import { useFaqListStore } from '@/stores/faq-list'
import { ROUTES } from '@/constants/routes'
import { trackType4 } from '@/server/api/save-event-tracking-log'

const { t } = useI18n()
const activeTab = ref('vprop')
const router = useRouter()
const faqListStore = useFaqListStore()

const faqSections = ref([])
const activeFaq = ref(null)

onMounted(async () => {
  if (activeTab.value === 'vprop') {
    await fetchFaqList()
  }
})

const fetchFaqList = async () => {
  try {
    const response = await getFaqListApi({ type: 1 })
    if (response.data?.data) {
      faqSections.value = response.data.data
    }
  } catch (error) {
    console.error('Failed to fetch FAQ list:', error)
  }
}

const handleQuestionClick = (section, item) => {
  faqListStore.saveCurrentQuestion(section, item)
  router.push({ name: ROUTES.DOWNLOAD_FAQ_DETAIL })
}

const downloadVpropApp = () => {
  window.open('https://v-prop.s3.us-east-1.amazonaws.com/vproptrader-unix.apk', '_self')
}

const tabsData = computed(() => ({
  mt5: {
    image: imgMt5,
    description: t('DOWNLOAD.DESCRIPTIONS.MT5')
  },
  fortex: {
    image: imgFortex,
    description: t('DOWNLOAD.DESCRIPTIONS.FORTEX')
  }
}))

const currentTab = computed(() => tabsData.value[activeTab.value])

const handleDownload = async platform => {
  // 添加下载埋点
  if (platform === 'ios') {
    trackType4._trackIOSDownload()
  } else if (platform === 'android') {
    trackType4._trackAndroidDownload()
  }

  const platformLinks = DOWNLOAD_LINKS[activeTab.value]

  if (!platformLinks) {
    showToast(t('ERRORS.DOWNLOAD_LINK_NOT_AVAILABLE'))
    return
  }

  let link = ''
  if (platform === 'android') {
    link = platformLinks.androidUrl
  } else if (platform === 'ios') {
    link = platformLinks.iosUrl
  } else if (platform === 'web') {
    link = platformLinks.webUrl
  }

  if (link) {
    try {
      // 如果是web平台，在新窗口打开；其他平台在当前窗口打开
      const target = platform === 'web' ? '_blank' : '_self'
      window.open(link, target)
    } catch (error) {
      console.error('Failed to open download link:', error)
      showToast(t('ERRORS.OPEN_DOWNLOAD_LINK'))
    }
  } else {
    showToast(t('ERRORS.DOWNLOAD_LINK_NOT_AVAILABLE'))
  }
}
</script>

<style lang="scss" scoped>
.download-page {
  height: 100%;
  font-family: $font-family-sf-ui-display;

  :not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
  }

  .sub-page-layout {
    // background: linear-gradient(180deg, #003640 37%, #074854 100%);
    background: $bg-dark-1;

    :deep(.van-nav-bar__content) {
      // background: #003640;
      background: $bg-dark-1;
    }
  }
}

.download-container {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.tabs-container {
  display: flex;
  justify-content: space-around;
  padding: 0 20px;
  flex-shrink: 0;
}

.tab {
  position: relative;
  padding: 10px 5px;
  background: transparent;
  color: #fff;
  font-size: 16px;
  font-weight: normal;
  line-height: 18px;
  cursor: pointer;
  border: none;
  opacity: 0.8;

  &.disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &.active {
    color: $primary-color;
    font-size: 16px;
    font-weight: bold;
    font-weight: 500;
    opacity: 1;
    line-height: 18px;

    &::after {
      position: absolute;
      right: 0;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 16px;
      height: 4px;
      content: '';
      background-color: $primary-color;
      border-radius: 1.5px;
    }
  }
}

.tab-content {
  flex-grow: 1;
  overflow: hidden;

  &.vprop-content {
    .content-wrapper {
      padding: 16px;
      padding-top: 24px;
    }
  }
}

.content-wrapper {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 20px;
  overflow-y: auto;
}

.content-body {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.platform-image {
  max-width: 263px;
  height: auto;
  object-fit: contain;
  margin-top: 20px;
}

.description-box {
  margin: 20px 0;
  padding: 16px;
  background: linear-gradient(
    124deg,
    rgb(239 248 248 / 10%) 6%,
    rgb(253 246 255 / 10%) 42%,
    rgb(242 225 212 / 10%) 81%
  );
  border-radius: 12px;
}

.description {
  color: #fff;
  font-size: 14px;
  font-weight: normal;
  line-height: 20px;
}

.download-buttons {
  display: flex;
  flex-direction: row;
  gap: 15px;
  width: 100%;
  margin-bottom: 20px;

  .download-btn-content {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .download-btn {
    display: flex;
    justify-content: center;
    align-items: center;
    width: auto;
    height: 32px;
    padding: 0 5px;
    background: $primary-color;
    color: #fff;
    flex-grow: 1;
    border: none;
    border-radius: 10px;
  }

  .btn-icon {
    width: 12px;
    height: 12px;
    margin-right: 8px;
  }
}

.download-section {
  padding: 24px 16px;
  background: $bg-dark-4;
  text-align: center;
  border-radius: 12px;
  margin-bottom: 16px;

  // &::after {
  //   content: '';
  //   position: absolute;
  //   top: 0;
  //   right: 0;
  //   left: 0;
  //   z-index: 0;
  //   height: 100px;
  //   background: radial-gradient(ellipse at 50% 0%, rgb(67 173 219 / 40%), transparent 45%);
  //   pointer-events: none;
  // }

  .title {
    color: #fff;
    font-size: 18px;
    font-weight: 500;
    line-height: 22px;
  }

  .subtitle {
    margin: 12px 0 16px;
    color: rgb(255 255 255 / 80%);
    font-size: 16px;
    font-weight: normal;
    line-height: normal;
  }

  .download-btn-vprop {
    height: 36px;
    padding: 10px 24px;
    background: $primary-color;
    color: #fff;
    font-size: 13px;
    line-height: normal;
    font-weight: 500;
    border-radius: 10px;
    border: none;
  }
}

.download-platforms-wrapper {
  margin-bottom: 16px;

  :deep(.platforms-container) {
    width: 100%;
    margin: 0;
  }
}

.operation-tips-section {
  padding: 16px 8px;
  background: $bg-dark-4;
  border-radius: 12px;

  .title {
    margin: 0 0 16px 8px;
    color: #fff;
    font-size: 18px;
    font-weight: bold;
    line-height: 22px;
  }

  .faq-list {
    .faq-section {
      margin-bottom: 20px;

      &:last-child {
        margin-bottom: 0;
      }

      .section-title {
        display: flex;
        align-items: center;
        height: 44px;
        color: #fff;
        font-size: 18px;
        font-weight: bold;
        padding-left: 12px;
        line-height: 22px;
      }
    }

    .question-item {
      position: relative;
      display: flex;
      align-items: flex-start;
      padding: 11px 16px;
      margin-bottom: 4px;
      cursor: pointer;
      transition: color 0.3s ease;
      background: rgb(255 255 255 / 5%);
      border-radius: 6px;

      &:active {
        .question-text {
          color: $primary-color;
        }
      }

      .question-arrow {
        flex-shrink: 0;
        width: 6px;
        height: 6px;
        background-color: $primary-color;
        border-radius: 50%;
        margin-right: 8px;
        margin-top: 7px;
      }

      .question-text {
        flex: 1;
        color: $text-white-0;
        font-size: 14px;
        font-weight: normal;
        line-height: 19px;
      }
    }
  }
}
</style>
