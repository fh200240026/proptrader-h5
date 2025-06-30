<template>
  <el-dialog
    v-model="show"
    width="404px"
    :before-close="handleClose"
    append-to-body
    class="pc-affiliate-poster-dialog"
    :align-center="true"
    title=""
  >
    <div class="poster-container" ref="contentRef">
      <div class="poster-content">
        <div class="bg-wrapper">
          <img
            class="bg-img"
            src="@/assets/images/affiliate/affiliate-qrcode-poster-background@2x.png"
            @load="handleImageLoad"
            v-loading="!imageLoaded"
          />
          <div class="dialog-content">
            <div class="logo-container">
              <img class="logo" src="@/assets/images/logo/logo-color2.png" alt="PROP TRADER" />
            </div>

            <div class="poster-content-section">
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
              <img class="qrcode-logo" src="@/assets/images/logo/logo-color.png" alt="V" />
            </div>

            <div class="footer-text">
              <p class="scan-text">{{ t('AFFILIATE.DIALOG.SCAN_QR_CODE') }}</p>
              <p class="download-text">{{ t('AFFILIATE.DIALOG.DOWNLOAD_NOW') }}</p>
            </div>

            <div class="rating">
              <div class="vlogo-container">
                <img src="@/assets/images/logo/logo-v-white.png" class="logo-icon" />
              </div>
              <div class="rating-container">
                <div class="trustpilot-container">
                  <img
                    src="@/assets/images/home/home-star@2x.png"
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
      </div>
    </div>

    <template #footer>
      <span class="dialog-footer">
        <el-button @click="handleClose">{{ t('BUTTONS.CANCEL') }}</el-button>
        <el-button type="primary" :loading="saving" @click="handleDownload">
          {{ t('COMMON.SAVE_THIS_PICTURE') }}
        </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, onMounted, watch, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import QrcodeVue from 'qrcode.vue'
import html2canvas from 'html2canvas'
import { useIBBaseInfoStore } from '@/stores/ib-base-info'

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
  return ibBaseInfoStore.fullInviteLink || ''
})

onMounted(async () => {
  // 组件挂载后获取邀请链接
  try {
    if (!ibBaseInfoStore.ibBaseInfo) {
      await ibBaseInfoStore.fetchIBBaseInfo()
    }
  } catch (error) {
    console.error('Failed to fetch invite code:', error)
    ElMessage.error(t('MESSAGES.ERROR.LOADING_FAILED'))
  }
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

// 下载海报图片
const handleDownload = async () => {
  if (saving.value) return

  try {
    saving.value = true

    // 延时等待UI更新
    await new Promise(resolve => setTimeout(resolve, 500))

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
    ElMessage.success(t('COMMON.SAVE_SUCCESS'))
  } catch (error) {
    console.error('Failed to download poster:', error)
    ElMessage.error(t('COMMON.SAVE_FAILED'))
  } finally {
    saving.value = false
  }
}
</script>

<style lang="scss" scoped>
.poster-container {
  display: flex;
  justify-content: center;
  align-items: center;

  .poster-content {
    position: relative;
    width: 380px;
    height: 560px;
  }

  .bg-wrapper {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
    border-radius: 16px;
    box-shadow: 0 8px 32px rgb(0 0 0 / 15%);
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
    padding: 24px;
    text-align: center;

    .logo-container {
      display: flex;
      align-items: center;
      margin-bottom: 12px;

      .logo {
        width: 180px;
        height: auto;
        object-fit: contain;
      }
    }

    .poster-content-section {
      margin: 12px 0 24px;

      .title {
        width: 320px;
        color: #0c2338;
        font-size: 22px;
        font-weight: 600;
        margin-bottom: 12px;
        line-height: 28px;
      }
    }

    .qrcode-container {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 150px;
      height: 150px;
      margin: -8px 0 20px;
      padding: 10px;
      background-color: #fff;
      border-radius: 8px;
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
        width: 42px;
        height: 42px;
        padding: 3px;
        transform: translate(-50%, -50%);
        background-color: #fff;
        border-radius: 4px;
      }
    }

    .footer-text {
      margin: 24px 0;

      .scan-text {
        color: #fff;
        font-size: 18px;
        font-weight: 600;
        margin-bottom: 6px;
        line-height: 22px;
        text-shadow: 0 2px 4px rgb(0 0 0 / 30%);
      }

      .download-text {
        margin: 0;
        color: #fff;
        font-size: 18px;
        font-weight: 500;
        line-height: 22px;
        text-shadow: 0 2px 4px rgb(0 0 0 / 30%);
      }
    }

    .rating {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      margin-top: auto;
      padding-bottom: 16px;

      .vlogo-container {
        display: flex;
        justify-content: center;
        align-items: center;
        margin-right: 12px;

        .logo-icon {
          width: 52px;
          height: 52px;
        }
      }

      .rating-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 6px 12px;
        background-color: rgb(255 155 0 / 15%);
        border-radius: 6px;
        backdrop-filter: blur(4px);

        .trustpilot-container {
          display: flex;
          align-items: center;
          gap: 4px;
          margin-bottom: 6px;

          .trustpilot-icon {
            width: 11px;
            height: 11px;
          }

          .trustpilot-text {
            color: #fff;
            font-size: 15px;
            font-weight: 500;
            line-height: 1;
            text-shadow: 0 1px 2px rgb(0 0 0 / 30%);
          }
        }

        .stars-row {
          display: flex;
          align-items: center;
          padding: 6px 8px;
          background: #394fb5;
          border-radius: 4px;
          gap: 6px;

          .group-star {
            width: 65px;
            height: 14px;
            object-fit: contain;
          }

          .score {
            color: #fff;
            font-size: 16px;
            font-weight: 600;
            line-height: 1;
          }
        }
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
.pc-affiliate-poster-dialog {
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
