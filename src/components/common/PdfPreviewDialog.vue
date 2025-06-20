<template>
  <van-popup
    v-model:show="dialogVisible"
    :style="{ height: '80%' }"
    round
    position="bottom"
    :close-on-click-overlay="false"
    :close-on-popstate="false"
    :safe-area-inset-top="true"
    :safe-area-inset-bottom="true"
    :z-index="9998"
    teleport="body"
    overlay-class="pdf-preview-overlay"
    class="pdf-preview-popup"
  >
    <div class="mobile-pdf-preview">
      <!-- 头部 -->
      <div class="pdf-header">
        <div class="header-left">
          <van-icon name="arrow-left" size="20" @click="handleClose" />
        </div>
        <div class="header-title">{{ title }}</div>
        <div class="header-right"></div>
      </div>

      <!-- PDF内容区域 -->
      <div class="pdf-content">
        <div
          ref="pdfContainer"
          :id="pdfContainerId"
          class="pdf-container"
          v-loading="{
            show: pdfLoading,
            height: '100%'
          }"
        ></div>
      </div>

      <!-- 底部按钮 -->
      <div class="pdf-footer">
        <van-button
          type="primary"
          size="large"
          block
          round
          @click="handleClose"
          class="understand-button"
        >
          {{ confirmText }}
        </van-button>
      </div>
    </div>
  </van-popup>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { showToast } from 'vant'
import Pdfh5 from 'pdfh5'
import '@/pc/styles/pdfh5.css'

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
        showToast('Failed to load PDF document')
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
      showToast('Failed to initialize PDF viewer')
    } finally {
      pdfLoading.value = false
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

onBeforeUnmount(() => {
  destroyPdf()
})
</script>

<style lang="scss" scoped>
.mobile-pdf-preview {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #fff;

  .pdf-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 50px;
    padding: 0 16px;
    background: #fff;
    border-bottom: 1px solid #ebedf0;

    .header-left,
    .header-right {
      display: flex;
      justify-content: center;
      width: 40px;
    }

    .header-title {
      flex: 1;
      color: #323233;
      font-size: 16px;
      font-weight: 600;
      text-align: center;
    }

    .van-icon {
      color: #969799;
    }
  }

  .pdf-content {
    position: relative;
    flex: 1;
    background: #fff;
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
        box-shadow: 0 2px 8px rgb(0 0 0 / 10%);
      }
    }
  }

  .pdf-footer {
    padding: 16px;
    background: #fff;
    border-top: 1px solid #ebedf0;

    .understand-button {
      height: 44px;
      font-size: 16px;
      font-weight: 600;

      :deep(.van-button__text) {
        font-weight: 600;
      }
    }
  }
}
</style>

<style lang="scss">
// 专门针对PDF预览弹窗的高z-index样式，确保其在TabBar之上
.pdf-preview-overlay {
  z-index: 9998 !important;
}

.pdf-preview-popup {
  z-index: 9998 !important;
}
</style>
