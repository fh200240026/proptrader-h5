<template>
  <div class="certificate-container">
    <!-- 证书遮罩logo -->

    <!-- 证书背景 -->
    <img class="certificate-bg" src="@/assets/images/certificate/certificate-background@2x.png" />

    <!-- 证书效果元素 -->
    <img class="certificate-effect" src="@/assets/images/certificate/certificate-effect@2x.png" />

    <!-- LOGO区域 -->
    <div class="logo-container">
      <img class="logo" src="@/assets/images/logo/logo_white.png" alt="PROP TRADER" />
    </div>

    <!-- 证书内容 -->
    <div class="certificate-content">
      <img
        class="mask-logo"
        src="@/assets/images/certificate/certificate-dialog-mask-logo@2x.png"
        alt="PROP TRADER"
      />
      <h1 class="user-name">{{ certificateAccount?.userName || 'Full Name' }},</h1>

      <p class="description" v-html="formattedDescription"></p>

      <p class="recognition" v-html="formattedRecognition"></p>

      <div class="certificate-info">
        <div class="info-item">
          <span class="label">{{ t('CERTIFICATE.LABELS.ACCOUNT_AMOUNT') }}:</span>
          <span class="value">${{ certificateAccount?.balance || 'Account Amount' }}</span>
        </div>

        <div class="info-item">
          <span class="label">{{ t('CERTIFICATE.LABELS.DATE') }}:</span>
          <span class="value">{{ formatDate }}</span>
        </div>
      </div>

      <p class="welcome-text" v-html="formattedWelcome"></p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { showToast } from 'vant'
import QrcodeVue from 'qrcode.vue'
import { getCertificateApi } from '@/server/api/certificate'

const route = useRoute()
const { t } = useI18n()

const { login, stepNumber } = route.params
const certificateAccount = ref(null)
const currentStepNumber = ref(Number(stepNumber) || 1)

// 格式化的日期
const formatDate = computed(() => {
  if (!certificateAccount.value?.passTime) {
    return '[Date]'
  }

  try {
    const passDate = new Date(certificateAccount.value.passTime)
    if (!isNaN(passDate.getTime())) {
      const day = String(passDate.getDate()).padStart(2, '0')
      const month = passDate.toLocaleString('en-US', { month: 'short' })
      const year = passDate.getFullYear()
      return `${day} ${month} ${year}`
    }
  } catch (error) {
    console.error('Error parsing date:', error)
  }

  return '[Date]'
})

// 格式化的描述文本（处理高亮标签）
const formattedDescription = computed(() => {
  const descriptionText = t(`CERTIFICATE.STEP${currentStepNumber.value}.DESCRIPTION`)
  return descriptionText.replace(
    /\[\[highlight\]\](.*?)\[\[\/highlight\]\]/g,
    '<span class="highlight">$1</span>'
  )
})

// 格式化的认可文本（处理高亮标签和用户名插值）
const formattedRecognition = computed(() => {
  const recognitionText = t(`CERTIFICATE.STEP${currentStepNumber.value}.RECOGNITION`)
  // 先替换用户名
  const withUserName = recognitionText.replace(
    /{userName}/g,
    certificateAccount.value?.userName || 'Full Name'
  )
  // 再处理高亮标签
  return withUserName.replace(
    /\[\[highlight\]\](.*?)\[\[\/highlight\]\]/g,
    '<span class="highlight">$1</span>'
  )
})

// 格式化的欢迎文本（处理高亮标签）
const formattedWelcome = computed(() => {
  const welcomeText = t(`CERTIFICATE.STEP${currentStepNumber.value}.WELCOME`)
  return welcomeText.replace(
    /\[\[highlight\]\](.*?)\[\[\/highlight\]\]/g,
    '<span class="highlight">$1</span>'
  )
})

// 使用stepNumber获取正确的文本
const getRecognitionText = computed(() => {
  const path = `CERTIFICATE.DIALOG.PHASE.STEP${currentStepNumber.value}.RECOGNITION`
  const recognition = t(path)
  if (!recognition) return ''
  return recognition.replace(/{userName}/g, certificateAccount.value?.userName || 'Full Name')
})

// 获取证书数据
const fetchCertificateData = async () => {
  try {
    // 从路由参数获取login和stepNumber

    if (!login) {
      showToast(t('CERTIFICATE.ERRORS.LOGIN_REQUIRED'))
      return
    }

    // 设置当前步骤
    currentStepNumber.value = Number(stepNumber) || 1

    // 获取证书数据
    const response = await getCertificateApi({ login })

    if (response?.data) {
      certificateAccount.value = {
        ...response.data,
        passTime: response.data.passTime
      }
    } else {
      showToast(t('CERTIFICATE.ERRORS.FETCH_FAILED'))
    }
  } catch (error) {
    console.error('Failed to fetch certificate data:', error)
    showToast(error.message || t('CERTIFICATE.ERRORS.FETCH_FAILED'))
  }
}

onMounted(() => {
  fetchCertificateData()
})
</script>

<style lang="scss" scoped>
// .certificate-container {
//   position: fixed;
//   inset: 0;
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   background-color: #fff;
//   height: 100%;
// }

.certificate-container {
  position: relative;
  width: 100%;
  max-width: 375px;
  height: 100%;

  //   height: 812px;

  //   max-height: 667px;
  font-family: $font-family-sf-ui-display;
  overflow: hidden auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: none;
  scroll-behavior: auto;
  padding-bottom: calc(env(safe-area-inset-bottom));

  &::-webkit-scrollbar {
    display: none;
  }

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
  }
}

.mask-logo {
  position: absolute;
  right: -60px;
  bottom: -30px;
  z-index: 2;
  width: 270px;
  height: 192px;
  object-fit: contain;
}

.certificate-bg {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: calc(812px - env(safe-area-inset-bottom));
  object-fit: cover;
}

.certificate-effect {
  position: absolute;
  top: -60px;
  left: -70px;
  z-index: 2;
  width: 800px;
  height: calc(812px - env(safe-area-inset-bottom));
  overflow: hidden;
  pointer-events: none;
}

.logo-container {
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  width: 154px;
  height: 154px;

  .logo {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
}

.certificate-content {
  position: absolute;
  top: 0;
  left: 0;
  margin-top: 154px;
  z-index: 10;
  display: flex;
  flex-direction: column;
  height: calc(812px - 154px - env(safe-area-inset-bottom));
  padding: 0 28px;
  color: #fff;
  text-align: left;
  overflow: hidden;

  .user-name {
    margin: 15px 0 24px;
    color: #f0e872;
    font-size: 20px;
    line-height: 24px;
    font-weight: bold;
  }

  .description {
    font-size: 16px;
    line-height: 24px;
    font-weight: 500;
    margin-bottom: 24px;

    :deep(.highlight) {
      color: #f0e872;
      font-weight: 600;
    }
  }

  .recognition {
    font-size: 16px;
    line-height: 24px;
    font-weight: 500;
    margin-bottom: 24px;

    :deep(.highlight) {
      color: #f0e872;
      font-weight: 600;
    }
  }

  .certificate-info {
    .info-item {
      margin-bottom: 24px;

      .label {
        display: block;
        color: #f0e872;
        font-size: 14px;
        font-weight: 600;
        margin-bottom: 4px;
      }

      .value {
        font-size: 14px;
        font-weight: 500;
      }
    }
  }

  .welcome-text {
    font-size: 16px;
    font-weight: 500;
    line-height: 24px;
    margin-bottom: 15px;

    :deep(.highlight) {
      color: #f0e872;
      font-weight: 600;
    }
  }
}
</style>
