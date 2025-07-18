<template>
  <el-dialog
    v-model="dialogVisible"
    :title="title"
    :width="dialogWidth"
    :before-close="handleClose"
    class="ignore-pdf-preview-dialog"
    modal-class="ignore-pdf-preview-dialog-modal"
    append-to-body
    align-center
    :close-on-click-modal="false"
    :show-close="false"
    destroy-on-close
  >
    <template #header="{ titleId, titleClass }">
      <div class="pdf-dialog-header">
        <h4 :id="titleId" :class="titleClass" class="pdf-dialog-title">
          {{ title }}
        </h4>
        <div class="pc-popover-close" @click="handleClose">
          <el-icon><Close /></el-icon>
        </div>
      </div>
    </template>

    <div class="pdf-preview-container">
      <div
        ref="pdfContainer"
        :id="pdfContainerId"
        class="pdf-container"
        v-el-loading="pdfLoading"
      ></div>
    </div>

    <template #footer>
      <div class="pdf-dialog-footer">
        <el-button type="primary" size="large" @click="handleClose" class="understand-button">
          {{ confirmText }}
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import Pdfh5 from 'pdfh5'
import '@/pc/styles/pdfh5.css'
import { Close } from '@element-plus/icons-vue'

const { t } = useI18n()

// Props
const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  pdfUrl: {
    type: String,
    required: true
  },
  title: {
    type: String,
    default: 'PDF Preview'
  },
  confirmText: {
    type: String,
    default: 'I Understand'
  }
})

// Emits
const emit = defineEmits(['update:visible', 'close'])

// Responsive dialog width
const windowWidth = ref(window.innerWidth)
const dialogWidth = computed(() => {
  if (windowWidth.value > 1440) {
    return '40%'
  }
  if (windowWidth.value > 992) {
    return '45%'
  }
  if (windowWidth.value > 768) {
    return '50%'
  }
  if (windowWidth.value > 480) {
    return '80%'
  }
  return '80%'
})
const updateWindowWidth = () => {
  windowWidth.value = window.innerWidth
}

// Reactive data
const pdfContainer = ref(null)
const pdfLoading = ref(true)
let pdfh5Instance = null

// Generate unique ID for PDF container
const pdfContainerId = `pdfContainer_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

// Computed
const dialogVisible = computed({
  get: () => props.visible,
  set: value => emit('update:visible', value)
})

// Methods
const handleClose = () => {
  emit('update:visible', false)
  emit('close')
}

const initializePdf = async () => {
  if (!props.pdfUrl || !dialogVisible.value) return

  await nextTick()

  const container = document.getElementById(pdfContainerId)
  if (container && !pdfh5Instance) {
    try {
      pdfLoading.value = true

      pdfh5Instance = new Pdfh5(`#${pdfContainerId}`, {
        pdfurl: props.pdfUrl,
        width: '100%',
        height: '100%',
        renderType: 'canvas',
        maxZoom: 3,
        scrollEnable: true,
        zoomEnable: true,
        lazy: false
      })

      pdfh5Instance.on('complete', function (status, msg, time) {
        console.log('PDF loaded successfully', status, msg, time)
        pdfLoading.value = false
      })

      pdfh5Instance.on('error', function (msg) {
        console.error('PDF loading error:', msg)
        pdfLoading.value = false
        ElMessage.error('Failed to load PDF document')
      })

      // 设置超时，如果加载时间过长则停止loading
      setTimeout(() => {
        if (pdfLoading.value) {
          pdfLoading.value = false
          console.warn('PDF loading timeout')
        }
      }, 10000)
    } catch (error) {
      console.error('Failed to initialize PDF viewer:', error)
      pdfLoading.value = false
      ElMessage.error('Failed to initialize PDF viewer')
    }
  }
}

const destroyPdf = () => {
  if (pdfh5Instance) {
    try {
      pdfh5Instance.destroy()
      pdfh5Instance = null
    } catch (error) {
      console.warn('Error destroying PDF instance:', error)
    }
  }
}

// Watch for dialog visibility changes
watch(dialogVisible, async newVisible => {
  if (newVisible) {
    await initializePdf()
  } else {
    destroyPdf()
  }
})

onMounted(() => {
  window.addEventListener('resize', updateWindowWidth)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateWindowWidth)
  destroyPdf()
})
</script>

<style lang="scss" scoped>
// PDF预览弹窗样式
.ignore-pdf-preview-dialog {
  .pdf-dialog-header {
    position: relative;

    .pdf-dialog-title {
      padding: 0;
      color: #fff;
      font-size: 0.22rem;
      font-weight: 600;
      text-align: center;
      font-style: normal;
      line-height: normal;
    }
  }

  .pdf-preview-container {
    position: relative;
    width: 100%;
    height: 65vh;
    background: #fff;
    border: 0.01rem solid #e5e7eb;
    border-radius: 0.08rem;
    overflow: hidden;

    .pdf-container {
      width: 100%;
      height: 100%;
      background: #fff;

      :deep(.pdfjs) {
        width: 100% !important;
        height: 100% !important;
        background: #fff !important;
      }

      :deep(.pdfh5-container) {
        width: 100% !important;
        height: 100% !important;
        background: #fff !important;
      }

      // 确保PDF页面背景是白色
      :deep(canvas) {
        background: #fff !important;
      }

      :deep(.page) {
        margin: 0 auto;
        background: #fff !important;
        box-shadow: 0 0.02rem 0.08rem rgb(0 0 0 / 10%);
      }
    }
  }

  .pdf-dialog-footer {
    display: flex;
    justify-content: center;
    padding: 0;

    .understand-button {
      width: 50%;
      height: 0.48rem;
      background: $primary-color-pc;
      color: #fff;
      font-family: Poppins;
      font-size: 0.16rem;
      font-weight: 600;
      border-radius: 0.34rem;
      font-style: normal;
      line-height: normal;
      text-transform: capitalize;
      border: none;

      &:hover {
        opacity: 0.9;
      }
    }
  }
}

.pc-popover-close {
  position: absolute;
  top: 0;
  right: 0.16rem;
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0.08rem;
  color: #fff;
  font-size: 0.2rem;
  cursor: pointer;
  opacity: 0.8;
  border-radius: 50%;
  transition: all 0.3s ease;

  &:hover {
    opacity: 1;
    background: rgb(255 255 255 / 10%);
  }
}
</style>

<style lang="scss">
.ignore-pdf-preview-dialog {
  border: 0.01rem solid rgb(255 255 255 / 10%) !important;
  backdrop-filter: blur(0.13rem) !important;
  background: rgb(255 255 255 / 4%) !important;
  color: #fff !important;
  border-radius: 0.3rem !important;
  overflow: hidden !important;

  &::before {
    position: absolute;
    top: -0.94rem;
    left: -0.93rem;
    z-index: -1;
    width: 1.87rem;
    height: 1.87rem;
    background: #6daaff;
    content: '';
    filter: blur(1.085rem);
  }
}

.ignore-pdf-preview-dialog-modal {
  z-index: 20000 !important;
}

// PDF预览弹窗全局样式
.pdf-preview-dialog {
  .el-dialog {
    border-radius: 0.12rem;
    overflow: hidden;
    background: #fff;
  }

  .el-dialog__header {
    padding: 0.2rem 0.24rem 0.16rem;
    border-bottom: 0.01rem solid #e5e7eb;
    background: #fff;
  }

  .el-dialog__body {
    padding: 0.24rem;
    background: #fff;
  }

  .el-dialog__footer {
    padding: 0.16rem 0.24rem 0.24rem;
    border-top: 0.01rem solid #e5e7eb;
    background: #fff;
    text-align: center;
  }

  /* .el-dialog__headerbtn {
    top: 0.16rem;
    right: 0.16rem;
    color: #6b7280;
    font-size: 0.2rem;

    &:hover {
      color: #374151;
    }
  } */
}
</style>
