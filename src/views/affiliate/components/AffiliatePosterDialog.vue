<template>
  <teleport to="body">
    <van-dialog
      v-model:show="show"
      :show-confirm-button="false"
      :close-on-click-overlay="false"
      class-name="affiliate-poster-modal"
      @closed="handleClose"
    >
      <div class="affiliate-poster-dialog">
        <div class="bg-wrapper" ref="contentRef">
          <img
            class="bg-img"
            src="@/assets/images/affiliate/affiliate-qrcode-poster-background@2x.png"
            @load="handleImageLoad"
            v-loading="!imageLoaded"
          />
          <div class="dialog-content">
            <div class="logo-container">
              <!-- <img class="logo" src="@/assets/images/logo/logo-color2.png" alt="PROP TRADER" /> -->
              <img
                class="logo"
                src="@/assets/images/logo/logo-text-gradient.png"
                alt="PROP TRADER"
              />
            </div>

            <div class="poster-content">
              <h2 class="title">{{ t('AFFILIATE.DIALOG.POSTER_TITLE') }}</h2>
            </div>

            <div class="qrcode-container">
              <qrcode-vue
                :value="fullInviteLink"
                :size="95"
                level="H"
                render-as="svg"
                class="qrcode"
              ></qrcode-vue>
              <!-- <img class="qrcode-logo" src="@/assets/images/logo/logo-color.png" alt="V" /> -->
              <img class="qrcode-logo" src="@/assets/images/logo/logo-v-gradient.png" alt="V" />
            </div>

            <div class="footer-text">
              <p class="scan-text">{{ t('AFFILIATE.DIALOG.SCAN_QR_CODE') }}</p>
              <p class="download-text">{{ t('AFFILIATE.DIALOG.DOWNLOAD_NOW') }}</p>
            </div>

            <div class="rating">
              <div class="vlogo-container">
                <!-- <img src="@/assets/images/logo/logo-v-white.png" class="logo-icon" /> -->
                <img src="@/assets/images/logo/logo-v-gradient.png" class="logo-icon" />
              </div>
              <div class="rating-container">
                <div class="trustpilot-container">
                  <img
                    src="@/assets/images/home/home-star.png"
                    alt="trustpilot"
                    class="trustpilot-icon"
                  />
                  <span class="trustpilot-text">Trustpilot</span>
                </div>
                <div class="stars-row">
                  <img
                    src="@/assets/images/home/home-group-star@2x.png"
                    alt="rating"
                    class="group-star"
                  />
                  <span class="score">4.8/5</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <van-button
          class="download-button"
          type="primary"
          :loading="saving"
          @click="handleDownload"
        >
          {{ t('COMMON.SAVE_THIS_PICTURE') }}
        </van-button>

        <div class="close-btn" v-show="imageLoaded" @click.stop="handleCustomClose">
          <van-icon name="cross" />
        </div>
      </div>
    </van-dialog>
  </teleport>
</template>

<script setup>
import { ref, onMounted, watch, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import QrcodeVue from 'qrcode.vue'
import html2canvas from 'html2canvas'
import { useIBBaseInfoStore } from '@/stores/ib-base-info'
import { showToast } from 'vant'

// 对话框props
const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  }
})

// 对话框事件
const emit = defineEmits(['update:visible', 'close'])
const show = ref(false)
const ibBaseInfoStore = useIBBaseInfoStore()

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
const saving = ref(false)

// 获取完整的邀请链接
const fullInviteLink = computed(() => {
  return ibBaseInfoStore.fullInviteLink
})

onMounted(async () => {
  // 组件挂载后获取邀请链接
  try {
    if (!ibBaseInfoStore.ibBaseInfo) {
      await ibBaseInfoStore.fetchIBBaseInfo()
    }
  } catch (error) {
    console.error('Failed to fetch invite code:', error)
    showToast({
      message: t('MESSAGES.ERROR.LOADING_FAILED'),
      position: 'middle'
    })
  }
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

// 下载海报图片
const handleDownload = async () => {
  if (saving.value) return

  try {
    saving.value = true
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
    const a = document.createElement('a')
    a.href = imageUrl
    a.download = 'affiliate-poster.png'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)

    // 成功提示
    showToast({
      message: t('COMMON.SAVE_SUCCESS'),
      position: 'middle'
    })
  } catch (error) {
    console.error('Failed to download poster:', error)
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
.affiliate-poster-modal {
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
.affiliate-poster-dialog {
  position: relative;
  width: 290px;
  height: 430px;
  margin: 0 auto;
  overflow: visible;
  font-family: $font-family-sf-pro-display;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-pro-display;
  }

  .bg-wrapper {
    position: relative;
    width: 290px;
    height: 430px;
    margin: 0 auto; /* 确保居中 */
    overflow: hidden;
    border-radius: 16px;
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

      .logo {
        width: 138px;
        height: auto;
        object-fit: contain;
      }
    }

    .poster-content {
      margin: 10px 0 20px;

      .title {
        width: 274px;
        color: #0c2338;
        font-size: 18px;
        font-weight: bold;
        font-weight: 500;
        margin-bottom: 10px;
        line-height: 24px;
      }
    }

    .qrcode-container {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 136px;
      height: 136px;
      margin: -15px 0;
      padding: 8px;
      background-color: #fff;
      box-shadow: 0 4px 20px rgb(0 0 0 / 15%);

      .qrcode {
        display: block;
        width: 100%;
        height: auto;
      }

      .qrcode-logo {
        position: absolute;
        top: 50%;
        left: 50%;

        // width: 35px;
        // height: 30px;
        width: 35px;
        height: 30px;
        padding: 2px;
        transform: translate(-50%, -50%);
        background-color: #fff;
      }
    }

    .footer-text {
      margin-top: 30px;

      .scan-text {
        color: #fff;
        font-size: 16px;
        font-weight: bold;
        font-weight: 500;
        margin-bottom: 5px;
        line-height: 20px;
      }

      .download-text {
        margin: -3px 0 0;
        color: #fff;
        font-size: 16px;
        font-weight: 500;
        line-height: 20px;
      }
    }

    .rating {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      height: 100px;
      margin-top: 15px;

      .vlogo-container {
        display: flex;
        justify-content: center;
        align-items: center;

        .logo-icon {
          width: 45px;
          height: 35px;
        }
      }

      .rating-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin: 0 0 0 -10px;
        padding: 4px 10px;
        background-color: rgb(255 155 0 / 15%);
        border-radius: 4px;

        .trustpilot-container {
          display: flex;
          align-items: center;
          gap: 2px;
          margin-bottom: 4px;

          .trustpilot-icon {
            width: 12px;
            height: 12px;
          }

          .trustpilot-text {
            color: #fff;
            font-family: $font-family-sf-ui-display;
            font-size: 13.81px;
            font-weight: 500;
            font-weight: normal;
            line-height: 1;
            line-height: 12.75px;
          }
        }

        .stars-row {
          display: flex;
          align-items: center;
          padding: 4px;
          background: #394fb5;
          gap: 4px;

          .group-star {
            width: 58px;
            height: 12px;
            object-fit: contain;
          }

          .score {
            color: #fff;
            font-family: $font-family-sf-ui-display;
            font-size: 14px;
            font-weight: 500;
            line-height: 1;
            line-height: 12.75px;
          }
        }
      }
    }
  }

  .download-button {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 250px !important;
    height: 44px !important;
    margin: 30px auto 0 !important;

    // background: #ff5e37 !important;
    // border-color: #ff5e37 !important;
    background: $primary-color !important;
    border-color: $primary-color !important;
    color: #fff !important;
    font-size: 18px !important;
    font-weight: bold !important;
    border-radius: 10px !important;
    box-shadow: 0 4px 8px rgb(255 94 55 / 30%) !important;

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
    margin-top: -57px;
    background: rgb(0 0 0 / 30%);
    border: 1px solid #fff;
    border-radius: 50%;
    cursor: pointer;

    :deep(.van-icon) {
      color: #fff;
      font-size: 14px;
    }

    &:active {
      opacity: 0.8;
    }
  }
}
</style>
