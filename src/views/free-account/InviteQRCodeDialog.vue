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
            <img class="logo" src="@/assets/images/logo/logo_white_new.png" alt="PROP TRADER" />
          </div>

          <div class="invite-text">
            {{ t('FREE_ACCOUNT.INVITE_TEXT') }}
          </div>

          <!-- image-settings设置logo图片在html2canvas截图保存中无法显示，暂时不使用该方式 -->
          <!-- <div class="qrcode-container">
            <qrcode-vue
              :value="inviteUrl"
              :size="120"
              level="H"
              render-as="svg"
              class="qrcode"
              :image-settings="imgSettings"
            ></qrcode-vue>
          </div> -->
          <div class="qrcode-container">
            <qrcode-vue
              :value="inviteUrl"
              :size="114"
              level="H"
              render-as="svg"
              class="qrcode"
            ></qrcode-vue>
            <img class="qrcode-logo" src="@/assets/images/logo/vlogo_color.png" alt="V" />
          </div>

          <div class="instructions">
            <div class="step step-1">{{ t('FREE_ACCOUNT.SCAN_QR_CODE') }}</div>
            <div class="step step-2">{{ t('FREE_ACCOUNT.DOWNLOAD_AND_GET') }}</div>
          </div>

          <div class="trustpilot-container">
            <img class="logo" src="@/assets/images/logo/vlogo_color.png" />
            <div class="trustpilot-content">
              <img class="trustpilot-logo" src="@/assets/images/home/home-star@2x.png" />
              <div class="rating">{{ t('HOME.COMMUNITY_REVIEWS.TRUSTPILOT') }}</div>
            </div>
            <div class="rating-score">
              {{
                t('HOME.COMMUNITY_REVIEWS.RATING_SCORE', {
                  count: totalReviews,
                  score: actualRating
                })
              }}
            </div>
          </div>
        </div>
      </div>

      <van-button class="save-button" type="primary" :loading="saving" @click="saveImage">
        {{ t('FREE_ACCOUNT.SAVE_THIS_PICTURE') }}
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
import { useHomeDataStore } from '@/stores/home-data'
import { useFreeAccountStore } from '@/stores/free-account'
import logoColor from '@/assets/images/logo/logo_color_new.png'
import { _getUrlParamValue } from '@/utils'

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
const homeDataStore = useHomeDataStore()
const freeAccountStore = useFreeAccountStore()
const imgSettings = ref({
  // src: new URL('@/assets/images/logo/logo_color_new.png', import.meta.url).href,
  src: logoColor,
  width: 30,
  height: 30,
  excavate: true
})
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

// 获取邀请链接
const inviteUrl = computed(() => {
  return freeAccountStore.inviteLink || '' // 默认值，防止链接为空
})

// 从store中获取productData数据
const productData = computed(() => {
  return homeDataStore.homeData?.productData || []
})

// 获取实际的评分数值
const actualRating = computed(() => {
  if (!productData.value || productData.value.length === 0) {
    return '4.8'
  }

  // 获取第一个元素作为评分数据，通常是Trustpilot评分
  const ratingItem = productData.value[0]
  if (ratingItem && ratingItem.dataContent) {
    return ratingItem.dataContent
  }

  return '4.8'
})

// 总评论数
const totalReviews = computed(() => {
  return '4,032'
})

onMounted(async () => {
  // 组件挂载后获取邀请链接
  try {
    await freeAccountStore.fetchPropInviteLink()
  } catch (error) {
    console.error('Failed to fetch invite link:', error)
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

// 保存图片到相册
const saveImage = async () => {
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
  width: 290px;
  max-width: 90vw;
  margin: 0 auto;
  overflow: visible;
  font-family: $font-family-sf-ui-display;

  /* 为关闭按钮提供空间 */
  padding-top: 50px;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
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
    padding: 10px 20px 0;
    text-align: center;

    .logo-container {
      display: flex;
      align-items: center;
      margin-top: -35px;

      .logo {
        width: 138px;
        height: 138px;
        object-fit: contain;
      }
    }

    .invite-text {
      display: -webkit-box;
      width: 235px;
      color: #333;
      font-size: 18px;
      font-weight: bold;
      margin-top: -20px;
      line-height: 20px;
      letter-spacing: 0;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .qrcode-container {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 44.52%;
      padding: 2.74%;
      margin-top: 15px;
      background-color: #fff;
      box-shadow: 0 2px 8px rgb(0 0 0 / 10%);

      .qrcode {
        display: block;
        width: 100%;
        height: auto;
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
        font-weight: normal;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    }

    .trustpilot-container {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: start;
      margin-top: 20px;

      .logo {
        position: absolute;
        top: -50%;
        left: -50%;
        width: 48px;
        height: 40px;
        margin: 40px 130px;
        transform: translate(-50%, -50%);
      }

      .trustpilot-content {
        display: flex;
        justify-content: center;
        align-items: center;
        margin: 0 0 0 70px;

        .trustpilot-logo {
          width: 8px;
          height: 8px;
          margin-right: 2px;
        }

        .rating {
          color: #333;
          font-size: 10px;
        }
      }

      .rating-score {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 108px;
        height: 20px;
        margin: 0 0 0 70px;
        background-color: #ff9b71;
        color: #fff;
        font-size: 10px;
        font-weight: 500;
        border-radius: 2px;
      }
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
    background: #ff5e37 !important;
    border-color: #ff5e37 !important;
    color: #fff !important;
    font-size: 16px !important;
    font-weight: bold !important;
    text-align: center !important;
    border-radius: 22px !important;
    box-shadow: 0 4px 8px rgb(255 94 55 / 30%) !important;

    &:active {
      opacity: 0.9;
    }

    &:disabled {
      opacity: 0.8;
      background: #ff5e37 !important;
      border-color: #ff5e37 !important;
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
