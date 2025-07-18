<template>
  <el-dialog
    v-model="show"
    width="350px"
    :before-close="handleClose"
    append-to-body
    class="pc-affiliate-qr-dialog"
    :align-center="true"
    title=""
  >
    <div class="qr-container" ref="contentRef">
      <div class="qr-content">
        <div class="bg-wrapper">
          <div class="dialog-content">
            <div class="qrcode-container">
              <qrcode-vue
                :value="fullInviteLink"
                :size="200"
                level="H"
                render-as="svg"
                class="qrcode"
              ></qrcode-vue>
              <img class="qrcode-logo" src="@/assets/images/logo/logo-v-gradient.png" alt="V" />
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

// 关闭对话框
const handleClose = () => {
  show.value = false
  emit('close')
}

// 下载二维码图片
const handleDownload = async () => {
  if (saving.value) return

  try {
    saving.value = true

    // 延时等待UI更新
    await new Promise(resolve => setTimeout(resolve, 300))

    if (!contentRef.value) return

    // 使用html2canvas将DOM元素转为canvas
    const canvas = await html2canvas(contentRef.value, {
      useCORS: true, // 确保可以加载跨域图片
      scale: 2, // 提高图片质量
      backgroundColor: '#ffffff' // 白色背景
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
    ElMessage.success(t('COMMON.SAVE_SUCCESS'))
  } catch (error) {
    console.error('Failed to download QR code:', error)
    ElMessage.error(t('COMMON.SAVE_FAILED'))
  } finally {
    saving.value = false
  }
}
</script>

<style lang="scss" scoped>
.qr-container {
  display: flex;
  justify-content: center;
  align-items: center;

  .qr-content {
    position: relative;
    width: 100%;
    max-width: 300px;
  }

  .bg-wrapper {
    position: relative;
    width: 100%;
    padding: 10px 20px;
    background:
      linear-gradient(150deg, rgb(255 55 0 / 8.7%) 0%, rgb(255 255 255 / 0%) 46%),
      linear-gradient(197deg, rgb(255 243 23 / 23.5%) -3%, rgb(255 255 255 / 0%) 56%),
      linear-gradient(179deg, #ffd19f -18%, #fff 44%);
    border-radius: 16px;
    border: 1px solid #dee2e6;
  }

  .dialog-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;

    .qrcode-container {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 280px;
      height: 280px;
      padding: 20px;
      background-color: #fff;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgb(0 0 0 / 10%);

      .qrcode {
        display: block;
        width: 100%;
        height: auto;
      }

      .qrcode-logo {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 50px;
        height: 50px;
        padding: 6px;
        transform: translate(-50%, -50%);
        background-color: #fff;
        border-radius: 4px;
        object-fit: contain;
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
.pc-affiliate-qr-dialog {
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
