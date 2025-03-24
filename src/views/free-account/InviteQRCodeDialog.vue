<template>
  <van-dialog
    v-model:show="show"
    :show-confirm-button="false"
    :close-on-click-overlay="false"
    class-name="invite-qr-modal"
    @closed="handleClose"
  >
    <div class="invite-qrcode-dialog">
      <div class="bg-wrapper" ref="contentRef">
        <img
          class="bg-img"
          src="@/assets/images/free-account/free-account-invite-qrcode-background@2x.png"
          @load="handleImageLoad"
          v-loading="!imageLoaded"
        />
        <div class="dialog-content">
          <div class="logo-container">
            <img class="logo" src="@/assets/images/logo/logo_white.png" alt="PROP TRADER" />
          </div>

          <div class="invite-text">
            I am geting a Free Funded Account now, come and get it together!
          </div>

          <div class="qrcode-container">
            <qrcode-vue
              :value="inviteUrl"
              :size="120"
              level="H"
              render-as="svg"
              class="qrcode"
            ></qrcode-vue>
            <img class="qrcode-logo" src="@/assets/images/logo/logo_color.png" alt="V" />
          </div>

          <div class="instructions">
            <div class="step step-1">1. Scan the QR code</div>
            <div class="step step-2">2. Download and get the Free Funded Account</div>
          </div>

          <div class="trustpilot">
            <div class="trustpilot-container">
              <!-- <img
                class="trustpilot-logo"
                src="@/assets/images/trustpilot-logo.png"
                alt="Trustpilot"
              /> -->
              <div class="rating">★ Trustpilot</div>
            </div>
            <div class="rating-score">4.6/5 1,032 Reviews</div>
          </div>
        </div>
      </div>

      <div class="save-button" @click="saveImage">Save this Picture</div>

      <div class="close-btn" v-show="imageLoaded" @click.stop="handleCustomClose">
        <van-icon name="cross" size="16" />
      </div>
    </div>
  </van-dialog>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import QrcodeVue from 'qrcode.vue'
import html2canvas from 'html2canvas'

// 对话框props
const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  maskClosable: {
    type: Boolean,
    default: true
  }
})

// 对话框事件
const emit = defineEmits(['update:visible', 'close'])
const show = ref(false)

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
const contentRef = ref(null)
const imageLoaded = ref(false)
const inviteUrl = 'http://test.rosygray.com/login'

onMounted(() => {
  // 可以在这里添加埋点逻辑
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
  try {
    if (!contentRef.value) return

    // 使用html2canvas将DOM元素转为canvas
    const canvas = await html2canvas(contentRef.value, {
      useCORS: true, // 确保可以加载跨域图片
      scale: 2, // 提高图片质量
      backgroundColor: null // 保持透明背景
    })

    // 将canvas转为dataURL
    const imageUrl = canvas.toDataURL('image/png')

    // 创建a标签并触发下载
    if (navigator.userAgent.match(/mobile/i)) {
      // 移动设备处理
      const a = document.createElement('a')
      a.href = imageUrl
      a.download = 'invite-qrcode.png'
      a.click()
    } else {
      // 桌面设备处理
      const a = document.createElement('a')
      a.href = imageUrl
      a.download = 'invite-qrcode.png'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
    }

    // 成功提示
    console.log('Image saved successfully')
  } catch (error) {
    console.error('Failed to save image:', error)
  }
}
</script>

<style lang="scss">
/* 全局样式 - van-dialog 自定义样式 */
.invite-qr-modal {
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
.invite-qrcode-dialog {
  position: relative;
  width: 300px;
  max-width: 90vw;
  margin: 0 auto;
  overflow: visible;
  font-family: $font-family-sf-ui;

  /* 为关闭按钮提供空间 */
  padding-top: 50px;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui;
  }

  .bg-wrapper {
    position: relative;
    width: 290px;
    height: 430px;
    margin: 0 auto; /* 确保居中 */
    overflow: hidden;
    border-radius: 12px;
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
    padding: 20px;
    text-align: center;

    .logo-container {
      display: flex;
      align-items: center;
      margin-top: -45px;

      .logo {
        width: 138px;
        height: 138px;
        object-fit: contain;
      }
    }

    .invite-text {
      width: 235px;
      color: #333;
      font-size: 18px;
      margin-top: -20px;
      line-height: 22px;
      font-weight: bold;
      letter-spacing: 0;

      strong {
        color: #d83122;
      }
    }

    .qrcode-container {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 8px;
      margin-top: 15px;
      background-color: #fff;
      box-shadow: 0 2px 8px rgb(0 0 0 / 10%);

      .qrcode {
        display: block;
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
      }
    }

    .instructions {
      margin-top: 10px;
      width: 100%;

      .step {
        color: #2e0d02;
        font-weight: normal;
        line-height: 22px;
      }

      .step-1 {
        font-size: 16px;
        font-weight: 600;
      }

      .step-2 {
        font-size: 12px;
        font-weight: 300;
      }
    }

    .trustpilot {
      margin-top: auto;
      margin-bottom: 10px;

      .trustpilot-container {
        display: flex;
        justify-content: center;
        align-items: center;

        .trustpilot-logo {
          width: auto;
          height: 20px;
          margin-right: 5px;
        }

        .rating {
          color: #00b67a;
          font-size: 14px;
          font-weight: bold;
        }
      }

      .rating-score {
        color: #666;
        font-size: 12px;
        margin-top: 3px;
      }
    }
  }

  .save-button {
    width: 80%;
    margin: 15px auto 0;
    padding: 12px 0;
    background: #ff5e37;
    color: #fff;
    font-size: 16px;
    font-weight: bold;
    text-align: center;
    border-radius: 24px;
    cursor: pointer;
    box-shadow: 0 4px 8px rgb(255 94 55 / 30%);

    &:active {
      opacity: 0.9;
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

// /* 小屏幕适配 */
// @media screen and (height <= 700px) {
//   .invite-qrcode-dialog {
//     transform: scale(0.9);
//   }
// }

// /* 更小的屏幕进一步缩小 */
// @media screen and (height <= 600px) {
//   .invite-qrcode-dialog {
//     transform: scale(0.85);
//   }
// }
</style>
