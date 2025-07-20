<template>
  <teleport to="body">
    <van-dialog
      v-model:show="show"
      :show-confirm-button="false"
      :close-on-click-overlay="false"
      class-name="affiliate-qr-modal"
      @closed="handleClose"
    >
      <div class="affiliate-qrcode-dialog">
        <div class="bg-wrapper" ref="contentRef">
          <div class="dialog-content">
            <div class="qrcode-container">
              <qrcode-vue
                :value="fullInviteLink"
                :size="114"
                level="H"
                render-as="svg"
                class="qrcode"
              ></qrcode-vue>
              <!-- <img class="qrcode-logo" src="@/assets/images/logo/logo-color.png" alt="V" /> -->
              <img class="qrcode-logo" src="@/assets/images/logo/logo-v-gradient.png" alt="V" />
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

        <div class="close-btn" @click.stop="handleCustomClose">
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

// 自定义关闭按钮的关闭处理
const handleCustomClose = () => {
  show.value = false
}

// 关闭对话框
const handleClose = () => {
  emit('close')
}

// 下载二维码图片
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
    a.download = 'affiliate-qrcode.png'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)

    // 成功提示
    showToast({
      message: t('COMMON.SAVE_SUCCESS'),
      position: 'middle'
    })
  } catch (error) {
    console.error('Failed to download QR code:', error)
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
.affiliate-qr-modal {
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

    // background-color: transparent;
    background-color: transparent;
  }

  /* 隐藏底部按钮区域 */
  .van-dialog__footer {
    display: none;
  }
}
</style>

<style lang="scss" scoped>
.affiliate-qrcode-dialog {
  position: relative;
  width: 290px;
  max-width: 90vw;
  height: calc(100% + var(--van-nav-bar-height));
  margin: 0 auto;
  overflow: visible;
  font-family: $font-family-sf-pro-display;

  /* 为关闭按钮提供空间 */
  padding-top: 30px;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-pro-display;
  }

  .bg-wrapper {
    position: relative;
    width: 300px;
    height: 300px;
    margin: 0 auto; /* 确保居中 */
    // background: linear-gradient(150deg, rgb(255 55 0 / 8.7%) 0%, rgb(255 255 255 / 0%) 46%),
    //   linear-gradient(
    //     197deg,
    //     rgb(255 243 23 / 23.5%) -3%,
    //     rgb(255 255 255 / 0%) 56%,
    //     rgb(255 255 255 / 0%) 56%
    //   ),
    //   linear-gradient(179deg, #ffd19f -18%, #fff 44%);
    background: $bg-dark-3;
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
    padding: 11px;
    text-align: center;

    .qrcode-container {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      height: 100%;
      padding: 10px;
      background-color: #fff;

      .qrcode {
        display: block;
        width: 100%;
        height: auto;
      }

      .qrcode-logo {
        position: absolute;
        top: 50%;
        left: 50%;

        // width: 60px;
        // height: 55px;
        width: 60px;
        height: 50px;
        padding: 6px;
        transform: translate(-50%, -50%);
        background-color: #fff;
      }
    }
  }

  .download-button {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 250px !important;
    height: 44px !important;
    margin: 20px auto 0 !important;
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

    &:disabled {
      opacity: 0.8;
      background: #ff5e37 !important;
      border-color: #ff5e37 !important;
    }
  }

  .close-btn {
    position: absolute;
    top: -27px;
    right: 0;
    z-index: 10;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 30px;
    height: 30px;
    background: rgb(0 0 0 / 30%);
    border: 1px solid #fff;
    border-radius: 50%;
    cursor: pointer;

    :deep(.van-icon) {
      color: #fff;
    }

    &:active {
      opacity: 0.8;
    }
  }
}
</style>
