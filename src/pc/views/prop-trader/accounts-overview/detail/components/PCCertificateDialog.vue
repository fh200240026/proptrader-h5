<template>
  <el-dialog
    v-model="show"
    width="600px"
    :before-close="handleClose"
    append-to-body
    class="pc-certificate-dialog"
    :align-center="true"
    modal-class="default-modal"
  >
    <div class="certificate-container">
      <div class="certificate-content" ref="contentRef">
        <div class="bg-wrapper">
          <img
            class="bg-img"
            src="@/assets/images/certificate/certificate-dialog-background.webp"
            @load="handleImageLoad"
            v-loading="!imageLoaded"
          />
          <div class="dialog-content">
            <div class="passed-title">{{ t('CERTIFICATE.DIALOG.PASSED') }}</div>
            <div class="certificate-title">{{ t('CERTIFICATE.DIALOG.VERIFICATION') }}</div>

            <div class="certificate-info">
              <div class="presented-to">
                {{ t(`CERTIFICATE.DIALOG.PHASE.STEP${stepNumber}.PRESENTED_TO`) }}
              </div>
              <div class="user-name">{{ account?.userName || 'Xxx Xxxxxx' }}</div>
              <!-- <div class="user-name">&nbsp;</div> -->

              <div class="description">
                {{ t(`CERTIFICATE.DIALOG.PHASE.STEP${stepNumber}.DESCRIPTION`) }}
              </div>
              <div class="recognition">
                {{ getRecognitionText }}
              </div>

              <div class="signature-section">
                <div class="date-section">
                  <div class="account-amount">${{ account?.balance || 'Account Amount' }}</div>
                  <!-- <div class="account-amount">&nbsp;</div> -->
                  <div class="divider"></div>
                  <div class="account-label">
                    {{ t('CERTIFICATE.DIALOG.LABELS.ACCOUNT_AMOUNT') }}
                  </div>
                </div>

                <!-- <div class="date-section">
                <div class="date">{{ formatDate }}</div>
                <div class="divider"></div>
                <div class="date-label">{{ t('CERTIFICATE.DIALOG.LABELS.DATE') }}</div>
              </div> -->

                <div class="ceo-section">
                  <div class="ceo-name">Jonny</div>
                  <div class="divider"></div>
                  <div class="ceo-label">{{ t('CERTIFICATE.DIALOG.CEO') }}</div>
                </div>
              </div>
            </div>

            <div class="qrcode-container">
              <qrcode-vue
                :value="certificateUrl"
                :size="95"
                level="H"
                render-as="svg"
                class="qrcode"
              ></qrcode-vue>
              <img class="qrcode-logo" src="@/assets/images/logo/logo-v-color.png" alt="V" />
            </div>

            <!-- <div class="welcome-text">
              {{ t(`CERTIFICATE.DIALOG.PHASE.STEP${stepNumber}.WELCOME`) }}
            </div> -->
          </div>
        </div>
      </div>
    </div>

    <template #footer>
      <span class="dialog-footer">
        <el-button @click="handleClose">{{ t('BUTTONS.CANCEL') }}</el-button>
        <el-button type="primary" :loading="saving" @click="saveImage">
          {{ t('CERTIFICATE.DIALOG.SAVE_THIS_PICTURE') }}
        </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import QrcodeVue from 'qrcode.vue'
import html2canvas from 'html2canvas'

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

const emit = defineEmits(['update:visible', 'close'])

const { t } = useI18n()
const show = ref(false)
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

// 证书URL
const certificateUrl = computed(() => {
  const origin = window.location.origin
  let login = ''

  // 根据当前步骤选择对应的login
  if (props.stepNumber === 1) {
    login = props.account?.step1Login || ''
  } else if (props.stepNumber === 2) {
    login = props.account?.step2Login || ''
  }
  // return `https://vproptrader.com/`
  return `${origin}/#/certificate/${login}/${props.stepNumber}`
})

// 获取认证文本
const getRecognitionText = computed(() => {
  const path = `CERTIFICATE.DIALOG.PHASE.STEP${props.stepNumber}.RECOGNITION`
  // const recognition = t(path, { userName: '' })
  const recognition = t(path, { userName: props.account?.userName || 'XXX' })
  return recognition
})

// 格式化的日期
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

// 关闭对话框
const handleClose = () => {
  show.value = false
  emit('close')
}

// 保存图片
const saveImage = async () => {
  if (saving.value) return

  try {
    saving.value = true

    // 延时等待UI更新
    await new Promise(resolve => setTimeout(resolve, 1000))

    if (!contentRef.value) return

    // 使用html2canvas将DOM元素转为canvas
    const canvas = await html2canvas(contentRef.value, {
      useCORS: true,
      scale: 2,
      backgroundColor: null
    })

    // 将canvas转为dataURL
    const imageUrl = canvas.toDataURL('image/png')

    // 创建a标签并触发下载
    const a = document.createElement('a')
    a.href = imageUrl
    a.download = 'vebson-certification.png'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)

    // 成功提示
    ElMessage.success(t('COMMON.SAVE_SUCCESS'))
  } catch (error) {
    console.error('Save image error:', error)
    ElMessage.error(t('COMMON.SAVE_FAILED'))
  } finally {
    saving.value = false
  }
}
</script>

<style lang="scss" scoped>
.certificate-container {
  display: flex;
  justify-content: center;
  align-items: center;

  .certificate-content {
    position: relative;
    width: 540px;
    height: 540px;
  }

  .bg-wrapper {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }

  .bg-img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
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
    width: 100%;
    height: 100%;
    text-align: center;

    .passed-title {
      position: absolute;
      top: 48px;
      left: 64px;
      color: #150681;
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
      color: #150681;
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
    }

    .certificate-info {
      position: absolute;
      top: 190px;
      left: 64px;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      width: 412px;

      .presented-to {
        color: #000;
        font-size: 16px;
        font-weight: 500;
        line-height: normal;
        text-align: left;
        margin-bottom: 8px;
      }

      .user-name {
        color: #000;
        font-size: 20px;
        font-weight: 800;
        text-align: left;
        line-height: normal;
        margin-bottom: 15px;
        max-width: 310px;

        // background: transparent;
        // background: linear-gradient(180deg, #fff 14%, #fff56a 82%);
        // background-clip: text;
        // -webkit-text-fill-color: transparent;
      }

      .description {
        color: #000;
        font-size: 14px;
        font-weight: normal;
        line-height: 16px;
        text-align: left;
        margin-bottom: 10px;
      }

      .recognition {
        color: #000;
        font-size: 14px;
        font-weight: normal;
        line-height: 16px;
        text-align: left;
      }
    }

    .qrcode-container {
      position: absolute;
      top: 160px;
      right: 60px;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 18.5%;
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
        width: 25px;
        height: 25px;
        padding: 2px;
        transform: translate(-50%, -50%);
        background-color: #fff;
      }
    }

    .signature-section {
      // position: absolute;
      // right: 20px;
      // bottom: 55px;
      // left: 20px;
      display: flex;

      // justify-content: space-between;
      justify-content: center;
      align-items: center;
      gap: 50px;
      width: 412px;
      margin: 18px auto;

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
          color: #000;
          font-size: 14px;
          font-weight: 500;
          line-height: 16px;
        }

        .ceo-name {
          font-family: $font-family-whisper-regular;
          font-size: 26px;
          font-weight: bold;
        }

        .divider {
          width: 124px;
          height: 1px;

          // background-color: rgb(255 255 255 / 60%);
          background-color: #000;
          margin: 10px 0;
        }

        .date-label,
        .account-label,
        .ceo-label {
          color: #000;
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
      color: #000;
      font-size: 14px;
      font-weight: normal;
      line-height: 16px;
      text-align: left;
    }
  }
}

.dialog-footer {
  display: flex;
  justify-content: center;
  gap: 12px;

  .el-button {
    min-width: 80px;
    height: 38px;
  }
}
</style>

<style lang="scss">
.pc-certificate-dialog {
  background: transparent !important;
  box-shadow: none !important;

  .el-dialog__body {
    padding: 20px 0 10px;
  }

  .el-dialog__close {
    color: #fff;
    font-size: 28px;
  }

  .el-dialog__headerbtn {
    right: 15px;
  }
}
</style>
