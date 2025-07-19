<template>
  <van-dialog
    v-model:show="show"
    :show-confirm-button="false"
    :close-on-click-overlay="false"
    class-name="certificate-modal"
    @closed="handleClose"
  >
    <div class="certificate-dialog">
      <div class="bg-wrapper" ref="contentRef">
        <img
          class="bg-img"
          src="@/assets/images/certificate/certificate-dialog-background@2x.png"
          @load="handleImageLoad"
          v-loading="!imageLoaded"
        />
        <div class="dialog-content">
          <div class="passed-title">{{ t('CERTIFICATE.DIALOG.PASSED') }}</div>
          <div class="certificate-title">{{ t('CERTIFICATE.DIALOG.VERIFICATION') }}</div>

          <div class="logo-container">
            <img class="mask-logo" src="@/assets/images/logo/logo-v-mask.png" alt="PROP TRADER" />
            <!-- <img class="logo" src="@/assets/images/logo/logo-white.png" alt="PROP TRADER" /> -->
          </div>

          <div class="certificate-info">
            <div class="presented-to">
              {{ t(`CERTIFICATE.DIALOG.PHASE.STEP${stepNumber}.PRESENTED_TO`) }}
            </div>
            <div class="user-name">{{ account?.userName || 'Xxx Xxxxxx' }}</div>

            <div class="description">
              {{ t(`CERTIFICATE.DIALOG.PHASE.STEP${stepNumber}.DESCRIPTION`) }}
            </div>
            <div class="recognition">
              {{ getRecognitionText }}
            </div>
          </div>
          <!-- {{ certificateUrl }} -->
          <div class="qrcode-container">
            <div class="qrcode-logo-small">
              <!-- <img class="qrcode-logo-img" src="@/assets/images/logo/logo-white2.png" alt="" /> -->
              <img
                class="qrcode-logo-img"
                src="@/assets/images/logo/logo-text-gradient.png"
                alt=""
              />
            </div>
            <qrcode-vue
              :value="certificateUrl"
              :size="95"
              level="H"
              render-as="svg"
              class="qrcode"
            ></qrcode-vue>
            <!-- <img class="qrcode-logo" src="@/assets/images/logo/logo-v-color.png" alt="V" /> -->
            <img class="qrcode-logo" src="@/assets/images/logo/logo-v-gradient.png" alt="V" />
          </div>

          <div class="signature-section">
            <div class="date-section">
              <div class="account-amount">${{ account?.balance || 'Account Amount' }}</div>
              <div class="divider"></div>
              <div class="account-label">{{ t('CERTIFICATE.DIALOG.LABELS.ACCOUNT_AMOUNT') }}</div>
            </div>

            <div class="date-section">
              <div class="date">{{ formatDate }}</div>
              <div class="divider"></div>
              <div class="date-label">{{ t('CERTIFICATE.DIALOG.LABELS.DATE') }}</div>
            </div>

            <div class="ceo-section">
              <div class="ceo-name">Jonny</div>
              <div class="divider"></div>
              <div class="ceo-label">{{ t('CERTIFICATE.DIALOG.CEO') }}</div>
            </div>
          </div>

          <div class="welcome-text">
            {{ t(`CERTIFICATE.DIALOG.PHASE.STEP${stepNumber}.WELCOME`) }}
          </div>
        </div>
      </div>

      <van-button class="save-button" type="primary" :loading="saving" @click="saveImage">
        {{ t('CERTIFICATE.DIALOG.SAVE_THIS_PICTURE') }}
      </van-button>

      <div class="close-btn" v-show="imageLoaded" @click.stop="handleCustomClose">
        <van-icon name="cross" />
      </div>
    </div>
  </van-dialog>
</template>

<script setup>
import { ref, onMounted, watch, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import QrcodeVue from 'qrcode.vue'
import html2canvas from 'html2canvas'

// 对话框props
const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  account: {
    type: Object,
    default: () => ({})
  },
  stepNumber: {
    type: Number,
    default: 1
  }
})

// 对话框事件
const emit = defineEmits(['update:visible', 'close'])
const show = ref(false)
const certificateUrl = computed(() => {
  const origin = window.location.origin
  let login = ''

  // 根据当前步骤选择对应的login
  if (props.stepNumber === 1) {
    login = props.account?.step1Login || ''
  } else if (props.stepNumber === 2) {
    login = props.account?.step2Login || ''
  }

  return `${origin}/#/certificate/${login}/${props.stepNumber}`
})
const contentRef = ref(null)
const imageLoaded = ref(false)
const saving = ref(false)

// 监听visible属性变化
watch(
  () => props.visible,
  newVal => {
    show.value = newVal
  }
)

// 监听show变化，同步回父组件
watch(show, newVal => {
  if (newVal !== props.visible) {
    emit('update:visible', newVal)
  }
})

const { t } = useI18n()

// 使用stepNumber直接获取正确的文本
const getRecognitionText = computed(() => {
  const path = `CERTIFICATE.DIALOG.PHASE.STEP${props.stepNumber}.RECOGNITION`
  const recognition = t(path, { userName: props.account?.userName || 'XXX' })
  return recognition
})

// 格式化的日期 - 根据账户步骤获取对应的通过时间
const formatDate = computed(() => {
  // 根据步骤获取对应的通过时间
  let passTimeStr = ''

  if (props.stepNumber === 1 && props.account?.step1passTime) {
    passTimeStr = props.account.step1passTime
  } else if (props.stepNumber === 2 && props.account?.step2passTime) {
    passTimeStr = props.account.step2passTime
  }

  // 如果有通过时间，则解析并格式化
  if (passTimeStr) {
    try {
      const passDate = new Date(passTimeStr)
      if (!isNaN(passDate.getTime())) {
        const day = String(passDate.getDate()).padStart(2, '0')
        const month = passDate.toLocaleString('en-US', { month: 'short' })
        const year = passDate.getFullYear()
        return `${day} ${month} ${year}`
      }
    } catch (error) {
      console.error('Error parsing date:', error)
    }
  }

  // 如果没有通过时间或解析失败，使用当前日期
  const now = new Date()
  const day = String(now.getDate()).padStart(2, '0')
  const month = now.toLocaleString('en-US', { month: 'short' })
  const year = now.getFullYear()
  return `${day} ${month} ${year}`
})

// 图片加载完成
const handleImageLoad = () => {
  imageLoaded.value = true
}

// 自定义关闭按钮的关闭处理
const handleCustomClose = () => {
  show.value = false
}

// 关闭对话框
const handleClose = () => {
  emit('close')
}

// 保存图片到相册
const saveImage = async () => {
  if (saving.value) return

  try {
    saving.value = true

    // 使用宏任务强制让loading转圈UI先更新
    await new Promise(resolve => setTimeout(resolve, 1000))

    if (!contentRef.value) return

    // 使用html2canvas将DOM元素转为canvas
    const canvas = await html2canvas(contentRef.value, {
      useCORS: true,
      scale: 3.3334,
      backgroundColor: null
    })

    // 将canvas转为dataURL
    const imageUrl = canvas.toDataURL('image/png')

    // 创建a标签并触发下载
    if (navigator.userAgent.match(/mobile/i)) {
      // 移动设备处理
      const a = document.createElement('a')
      a.href = imageUrl
      a.download = 'vebson-certification.png'
      a.click()
    } else {
      // 桌面设备处理
      const a = document.createElement('a')
      a.href = imageUrl
      a.download = 'vebson-certification.png'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
    }

    // 成功提示
    showToast({
      message: t('COMMON.SAVE_SUCCESS'),
      position: 'middle'
    })
  } catch (error) {
    showToast({
      message: t('COMMON.SAVE_FAILED'),
      position: 'middle'
    })
  } finally {
    saving.value = false
  }
}
</script>

<style lang="scss">
/* 全局样式 - van-dialog 自定义样式 */
.certificate-modal {
  /* 确保垂直居中 */
  top: 50% !important;
  width: auto !important; /* 自适应宽度 */
  margin: 0 auto !important;
  overflow: visible !important; /* 允许内容溢出 */
  background-color: transparent !important; /* 透明背景 */
  max-width: 90% !important; /* 最大宽度 */
  transform: translateY(-50%) !important;

  .van-dialog__content {
    padding: 0;
    background-color: transparent;
  }

  /* 隐藏底部按钮区域 */
  .van-dialog__footer {
    display: none;
  }
}
</style>

<style lang="scss" scoped>
.certificate-dialog {
  position: relative;
  width: 324px;
  margin: 0 auto;

  // overflow: visible;
  font-family: $font-family-sf-ui-display;

  /* 为关闭按钮提供空间 */
  padding-top: 50px;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
  }

  /* 防止触摸事件穿透 */
  touch-action: none;

  .bg-wrapper {
    position: relative;
    width: 324px; /* 缩放后的宽度: 540px * 0.6 = 324px */
    height: 324px; /* 缩放后的高度: 540px * 0.6 = 324px */
    margin: 0 auto; /* 水平居中 */
    overflow: hidden;

    // border-radius: 16px;
  }

  .bg-img {
    position: absolute;
    top: 0;
    left: 0;
    transform: scale(1.6667); /* 缩放图片 */
    width: 60%;
    height: 60%;
    transform-origin: top left; /* 从左上角缩放 */
    object-fit: cover;
  }

  .dialog-content {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 540px; /* 原始内容宽度 */
    height: 540px; /* 原始内容高度 */
    text-align: center;
    transform: scale(0.6); /* 缩放内容 */
    transform-origin: top left; /* 从左上角缩放 */

    .passed-title {
      position: absolute;
      top: 48px;
      left: 64px;
      color: #fff;
      font-family: $font-family-alumnisans-bold;
      font-size: 64px;
      font-weight: 700;
      line-height: 56px;
      text-align: center;
    }

    .certificate-title {
      position: absolute;
      top: 118px;
      left: 64px;
      color: #fff;
      font-family: $font-family-alumnisans-bold;
      font-size: 64px;
      font-weight: 700;
      text-align: center;
      line-height: 40px;
    }

    .logo-container {
      .mask-logo {
        position: absolute;
        top: 0;
        right: -40px;
        z-index: 10;
        width: 270px;
        height: 192px;
        object-fit: contain;
      }

      .logo {
        position: absolute;
        top: 15px;
        right: 15px;
        z-index: -1;
        width: 154px;
        height: 154px;
        object-fit: contain;
      }
    }

    .certificate-info {
      position: absolute;
      top: 190px;
      left: 64px;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      width: 412px;
      margin-top: 15px;

      .presented-to {
        color: #fff;
        font-size: 16px;
        font-weight: 500;
        line-height: normal;
        text-align: left;
        margin-bottom: 8px;
      }

      .user-name {
        background: linear-gradient(180deg, #fff 14%, #fff56a 82%);
        color: $primary-color;
        font-size: 25px;
        font-weight: 800;
        text-align: left;
        line-height: normal;
        margin-bottom: 15px;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        text-fill-color: transparent;
      }

      .description {
        color: #fff;
        font-size: 14px;
        font-weight: normal;
        line-height: 16px;
        text-align: left;
        margin-bottom: 10px;
      }

      .recognition {
        color: #fff;
        font-size: 14px;
        font-weight: normal;
        line-height: 16px;
        text-align: left;
      }
    }

    .qrcode-container {
      position: absolute;
      top: 150px;
      right: 45px;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 18.5%; // 相对于父容器宽度的百分比
      height: auto;
      padding: 5px;
      background-color: #fff;
      border-radius: 5px;

      &::before {
        position: absolute;
        top: -3px;
        left: -3px;
        width: calc(100% + 6px);
        height: calc(100% + 6px);
        border-radius: 5px;
        background: rgb(255 255 255 / 20%);
        content: '';
      }

      .qrcode {
        display: block;
        width: 100%;
        height: auto;

        svg {
          width: 100%;
          height: auto;
        }
      }

      .qrcode-logo-small {
        position: absolute;
        top: -30px;
        left: 50%;
        transform: translate(-50%, -100%);

        .qrcode-logo-img {
          width: 140px;
        }
      }

      .qrcode-logo {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 35px;
        height: 30px;
        padding: 2px;
        transform: translate(-50%, -50%);
        background-color: #fff;
      }
    }

    .signature-section {
      position: absolute;
      right: 20px;
      bottom: 55px;
      left: 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 412px;
      margin: 24px auto;

      .date-section,
      .ceo-section {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        width: 30%;

        .date,
        .account-amount,
        .ceo-name {
          height: 16px;
          color: #fff;
          font-size: 14px;
          font-weight: 500;
          line-height: 16px;
        }

        .divider {
          width: 124px;
          height: 1px;
          background-color: rgb(255 255 255 / 60%);
          margin: 10px 0;
        }

        .date-label,
        .account-label,
        .ceo-label {
          color: #fff;
          font-size: 10px;
          font-weight: 500;
        }
      }
    }

    .welcome-text {
      position: absolute;
      right: 20px;
      bottom: 10px;
      left: 20px;
      width: 412px;
      margin: 15px auto;
      color: #fff;
      font-size: 14px;
      font-weight: normal;
      line-height: 16px;
      text-align: left;
    }
  }

  .save-button {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 250px !important;
    height: 44px !important;
    margin: 30px auto 0 !important;
    padding: 12px 0 !important;
    background: $primary-color !important;
    border-color: $primary-color !important;
    color: #fff !important;
    font-size: 16px !important;
    font-weight: bold !important;
    text-align: center !important;
    border-radius: 10px !important;
    box-shadow: 0 4px 8px rgb(255 94 55 / 30%) !important;

    &:active {
      opacity: 0.9;
    }

    &:disabled {
      opacity: 0.8;
      background: $primary-color !important;
      border-color: $primary-color !important;
    }
  }

  .close-btn {
    position: absolute;
    top: 0;
    right: 0;
    z-index: 10;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 30px;
    height: 30px;
    background: transparent;
    border-radius: 50%;
    border: 1px solid #fff;
    cursor: pointer;

    :deep(.van-icon) {
      color: #fff;
      padding-left: 1px;
    }

    &:active {
      opacity: 0.8;
    }
  }
}
</style>
