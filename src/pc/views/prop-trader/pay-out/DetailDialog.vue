<template>
  <el-dialog
    v-model="open"
    width="600px"
    :before-close="handleClose"
    append-to-body
    class="detail-modal"
    :align-center="true"
    modal-class="default-modal"
  >
    <div class="certificate-container">
      <div class="detail-content" ref="contentRef">
        <div class="bg-wrapper">
          <img
            class="bg-img"
            src="@/assets/images/certificate/certificate-dialog-background.webp"
            @load="handleImageLoad"
            v-loading="!imageLoaded"
          />
          <div class="dialog-content">
            <div class="header">
              <!-- <img class="img" src="@/assets/images/logo/logo-text-gradient.png" alt="" /> -->
              <div class="reward">{{ t('ME.TRANSACTION_LIST.LABELS.CERTIFICATE.REWARD') }}</div>
            </div>
            <!-- <div class="line-con">
              <img class="line-img" src="@/assets/images/certificate_line.png" alt="" />
              <img class="card-img" src="@/assets/images/certificate_card.png" alt="" />
            </div> -->
            <div class="info-con">
              <div class="info-text">
                <div class="title">
                  {{ t('ME.TRANSACTION_LIST.LABELS.CERTIFICATE.PRESENTED_TO') }}:
                </div>
                <div class="name">{{ data.userName }}</div>
                <!-- <div class="name">&nbsp;</div> -->
                <div class="title">
                  {{ t('ME.TRANSACTION_LIST.LABELS.CERTIFICATE.YOUR_REWARD') }}
                </div>
                <div class="price">${{ data.amount }}</div>
                <!-- <div class="price">&nbsp;</div> -->
              </div>
              <div class="info-erwei">
                <qrcode-vue
                  :value="certificateUrl"
                  :size="70"
                  level="H"
                  render-as="svg"
                  class="erwei-qrcode"
                ></qrcode-vue>
                <img class="qrcode-logo" src="@/assets/images/logo/logo-v-color.png" alt="V" />
              </div>
            </div>
            <div class="info-footer">
              <div class="footer-item">
                <div class="footer-text">{{ formatDate }}</div>
                <!-- <div class="footer-text">&nbsp;</div> -->
                <div class="footer-title">
                  {{ t('ME.TRANSACTION_LIST.LABELS.CERTIFICATE.DATE') }}
                </div>
              </div>
              <div class="footer-item">
                <div class="footer-text ceo">{{ data.ceoName }}</div>
                <div class="footer-title">CEO</div>
              </div>
            </div>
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
import { getPayoutCertificate } from '@/server/api/withdraw-log'
import html2canvas from 'html2canvas'
import QrcodeVue from 'qrcode.vue'

const props = defineProps({
  open: {
    type: Boolean,
    required: true
  },
  data: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update:open'])

const open = computed({
  get: () => props.open,
  set: val => emit('update:open', val)
})

const { t } = useI18n()

const data = ref({})
const imageLoaded = ref(false)

const init = async () => {
  try {
    const { data: r } = await getPayoutCertificate({
      id: props.data.id
    })
    if (r.code !== '0000') return
    data.value = r.data
  } catch (error) {
    console.log(error)
  }
}

watch(
  () => props.open,
  val => {
    if (val) {
      init()
    }
  }
)

// 证书URL
const certificateUrl = computed(() => {
  return `https://vproptrader.com/`
})

// 格式化的日期 - 根据账户步骤获取对应的通过时间
const formatDate = computed(() => {
  // 根据步骤获取对应的通过时间
  let passTimeStr = data.value.payoutDate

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

const saving = ref(false)
const contentRef = ref(null)

// 图片加载完成
const handleImageLoad = () => {
  imageLoaded.value = true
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
      scale: 2,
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
    ElMessage.success(t('COMMON.SAVE_SUCCESS'))
  } catch (error) {
    console.error('Save image error:', error)
    ElMessage.error(t('COMMON.SAVE_FAILED'))
  } finally {
    saving.value = false
  }
}

// 关闭对话框
const handleClose = () => {
  open.value = false
}
</script>

<style lang="scss" scoped>
.certificate-container {
  display: flex;
  justify-content: center;
  align-items: center;

  .detail-content {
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
    width: 100%;
    height: 100%;
    color: #000 !important;
  }

  .header {
    padding: 35px 60px 60px;
    min-height: 165px;

    .img {
      height: 28px;
    }

    .reward {
      color: #150681;
      font-family: $font-family-alumnisans-bold;
      font-size: 68px;
      font-weight: bold;
      line-height: 54px;
      margin-top: 47px;
    }
  }

  .line-con {
    position: relative;
    height: 20px;

    .line-img {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
    }

    .card-img {
      position: absolute;
      top: 0;
      right: 0;
      width: 35.56%;
      height: 100%;
    }
  }

  .info-con {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    padding: 0 44px 17px 64px;

    .info-text {
      .title {
        font-family: $font-family-sf-ui-display;
        font-size: 24px;
        line-height: 1.2;
        margin-bottom: 8px;
      }

      .name {
        // color: $primary-color;
        color: #000;
        font-family: $font-family-sf-ui-display;
        font-size: 27px;
        font-weight: bold;
        line-height: 1.2;
        margin-bottom: 20px;
      }

      .price {
        // color: $primary-color;
        color: #000;
        font-family: $font-family-sf-ui-display;
        font-size: 42px;
        font-weight: bold;
        line-height: 1.2;
        letter-spacing: 0.06em;
      }
    }

    .info-erwei {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 127px;
      min-width: 127px;
      height: 127px;
      background-color: #fff;
      border-radius: 7px;

      .erwei-qrcode {
        width: 118px;
        height: 118px;

        svg {
          width: 100%;
          height: 100%;
        }
      }

      .qrcode-logo {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 38px;
        height: 38px;
        padding: 3px;
        transform: translate(-50%, -50%);
        background-color: #fff;
        border-radius: 3px;
      }
    }
  }

  .info-footer {
    display: flex;
    justify-content: space-around;
    padding: 0 34px 34px;

    .footer-item {
      width: 30%;
      text-align: center;

      .footer-text {
        height: 54px;
        font-size: 20px;
        padding-bottom: 14px;

        // border-bottom: 1px solid rgb(255 255 255 / 50%);
        border-bottom: 1px solid #000;
        line-height: 54px;

        &.ceo {
          font-family: $font-family-whisper-regular;
          font-size: 44px;
          font-weight: bold;
        }
      }

      .footer-title {
        font-size: 17px;
        line-height: 1.2;
        margin-top: 14px;
      }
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
.detail-modal {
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
