<template>
  <teleport to="body">
    <van-dialog v-model:show="open" class-name="detail-modal" :close-on-click-overlay="true">
      <div class="detail-content" ref="contentRef">
        <div class="header">
          <!-- <img class="img" src="@/assets/images/logo/logo-white2.png" alt="" /> -->
          <!-- <img class="img" src="@/assets/images/logo/logo-text-color.png" alt="" /> -->
          <div class="reward">{{ t('ME.TRANSACTION_LIST.LABELS.CERTIFICATE.REWARD') }}</div>
        </div>
        <!-- <div class="line-con">
          <img class="line-img" src="@/assets/images/certificate_line.png" alt="" />
          <img class="card-img" src="@/assets/images/certificate_card.png" alt="" />
        </div> -->
        <div class="info-con">
          <div class="info-text">
            <div class="title">{{ t('ME.TRANSACTION_LIST.LABELS.CERTIFICATE.PRESENTED_TO') }}:</div>
            <div class="name">{{ data.userName }}</div>
            <div class="title">{{ t('ME.TRANSACTION_LIST.LABELS.CERTIFICATE.YOUR_REWARD') }}</div>
            <div class="price">${{ data.amount }}</div>
          </div>
          <div class="info-erwei">
            <qrcode-vue
              value="https://vproptrader.com"
              :size="70"
              level="H"
              render-as="svg"
              class="erwei-qrcode"
            ></qrcode-vue>
            <!-- <img class="qrcode-logo" src="@/assets/images/logo/logo-v-color.png" alt="V" /> -->
            <img class="qrcode-logo" src="@/assets/images/logo/logo-v-color.png" alt="V" />
          </div>
        </div>
        <div class="info-footer">
          <div class="footer-item">
            <div class="footer-text">{{ formatDate }}</div>
            <div class="footer-title">{{ t('ME.TRANSACTION_LIST.LABELS.CERTIFICATE.DATE') }}</div>
          </div>
          <div class="footer-item">
            <div class="footer-text ceo">{{ data.ceoName }}</div>
            <div class="footer-title">CEO</div>
          </div>
        </div>
      </div>

      <van-button class="save-button" type="primary" :loading="saving" @click="saveImage">
        {{ t('CERTIFICATE.DIALOG.SAVE_THIS_PICTURE') }}
      </van-button>
      <div class="close-btn" @click.stop="handleCustomClose">
        <van-icon name="cross" />
      </div>
    </van-dialog>
  </teleport>
</template>

<script setup>
import { watch } from 'vue'
import { useI18n } from 'vue-i18n'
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

const handleCustomClose = () => {
  open.value = false
}
</script>

<style lang="scss">
.detail-modal {
  padding-top: 40px;
  border-radius: 0 !important;
  background-color: transparent !important;
  position: relative;

  .detail-content {
    width: 320px;
    height: 320px;
    border-radius: 0 !important;

    // background: linear-gradient(135deg, #1d1d1d 0%, #064854 100%) !important;
    background-image: url('@/assets/images/certificate/certificate-dialog-background.webp');
    background-size: contain;
    background-position: center;
    background-repeat: no-repeat;
    color: #000 !important;
  }

  .header {
    padding: 20px 38px 35px;
    min-height: 100px;

    .img {
      height: 28px;
    }

    .reward {
      color: #150681;
      font-family: $font-family-alumnisans-bold;
      font-size: 40px;
      font-weight: bold;
      line-height: 32px;
      margin-top: 28px;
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
    padding: 0 26px 10px 38px;

    .info-text {
      .title {
        font-family: $font-family-sf-ui-display;
        font-size: 14px;
        line-height: 1.2;
        margin-bottom: 5px;
      }

      .name {
        // color: $primary-color;
        color: #000;
        font-family: $font-family-sf-ui-display;
        font-size: 16px;
        font-weight: bold;
        line-height: 1.2;
        margin-bottom: 12px;
      }

      .price {
        // color: $primary-color;
        color: #000;
        font-family: $font-family-sf-ui-display;
        font-size: 25px;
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
      width: 75px;
      min-width: 75px;
      height: 75px;
      background-color: #fff;
      border-radius: 4px;

      .erwei-qrcode {
        width: 70px;
        height: 70px;

        svg {
          width: 100%;
          height: 100%;
        }
      }

      .qrcode-logo {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 30px;
        height: 30px;
        padding: 2px;
        transform: translate(-50%, -50%);
        background-color: #fff;
        border-radius: 2px;
      }
    }
  }

  .info-footer {
    display: flex;
    justify-content: space-around;
    padding: 0 20px 20px;

    .footer-item {
      width: 30%;
      text-align: center;

      .footer-text {
        height: 32px;
        font-size: 12px;
        padding-bottom: 8px;

        // border-bottom: 1px solid rgb(255 255 255 / 50%);
        border-bottom: 1px solid #000;
        line-height: 32px;

        &.ceo {
          font-family: $font-family-whisper-regular;
          font-size: 26px;
          font-weight: bold;
        }
      }

      .footer-title {
        font-size: 10px;
        line-height: 1.2;
        margin-top: 8px;
      }
    }
  }

  .van-dialog__footer {
    display: none;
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

    .van-icon {
      color: #fff;
      padding-left: 1px;
    }

    &:active {
      opacity: 0.8;
    }
  }
}
</style>
