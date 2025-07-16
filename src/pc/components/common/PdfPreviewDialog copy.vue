<template>
  <div class="pdf-popover-wrapper" :class="{ 'pdf-visible': localVisible }">
    <!-- 全屏遮罩层 -->
    <div v-show="localVisible" class="pc-popover-overlay" @click="closePdfDialog"></div>

    <!-- 居中弹窗 -->
    <div v-show="localVisible" ref="popoverRef" class="ignore-pc-pdf-popover" :style="popoverStyle">
      <div class="el-popover__title" v-if="title">{{ title }}</div>
      <div class="pc-popover-close" @click.stop="closePdfDialog">
        <el-icon><Close /></el-icon>
      </div>
      <div class="pdf-preview-container">
        <div
          ref="pdfContainer"
          :id="pdfContainerId"
          class="pdf-container"
          v-el-loading="pdfLoading"
        ></div>
      </div>
      <div class="popover-footer">
        <button class="submit-button" @click="handleConfirm">{{ confirmText }}</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { Close } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import Pdfh5 from 'pdfh5'
import '@/pc/styles/pdfh5.css'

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

// 创建本地状态来跟踪visible的值
const localVisible = ref(props.visible)
// 弹窗DOM引用
const popoverRef = ref(null)
// PDF容器引用
const pdfContainer = ref(null)
const pdfLoading = ref(true)
let pdfh5Instance = null

// Generate unique ID for PDF container
const pdfContainerId = `pdfContainer_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

// 弹窗样式 - 参照InfoPopover的样式
const popoverStyle = ref({
  width: '50vw',
  maxWidth: '80vw',
  height: '65vh',
  position: 'fixed',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  zIndex: '3000',
  display: 'none'
})

const updateMaxWidth = () => {
  popoverStyle.value.maxWidth = window.innerWidth < 768 ? '90vw' : '80vw'
  popoverStyle.value.width = window.innerWidth < 768 ? '90vw' : '50vw'
}

// 监听props.visible的变化，更新本地状态
watch(
  () => props.visible,
  newValue => {
    localVisible.value = newValue

    if (newValue) {
      updateMaxWidth()
      nextTick(() => {
        popoverStyle.value = {
          ...popoverStyle.value,
          display: 'block'
        }
        initializePdf()
      })
    } else {
      popoverStyle.value = {
        ...popoverStyle.value,
        display: 'none'
      }
      destroyPdf()
    }
  }
)

// 专门用于关闭按钮的方法
const closePdfDialog = () => {
  localVisible.value = false
  emit('update:visible', false)
  emit('close')
}

const handleConfirm = () => {
  closePdfDialog()
}

// PDF初始化方法
const initializePdf = async () => {
  if (!props.pdfUrl || !localVisible.value) return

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

// 处理ESC键关闭
const handleKeydown = event => {
  if (event.key === 'Escape' && localVisible.value) {
    closePdfDialog()
  }
}

// 监听键盘事件
onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
  window.addEventListener('resize', updateMaxWidth)
  updateMaxWidth()
})

// 清除事件监听
onBeforeUnmount(() => {
  document.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('resize', updateMaxWidth)
  destroyPdf()
})
</script>

<style lang="scss" scoped>
.pdf-popover-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 2999;
  width: 100vw;
  height: 100vh;
  pointer-events: none;

  &.pdf-visible {
    pointer-events: auto;
  }
}

.pc-popover-overlay {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 2999;
  width: 100vw;
  height: 100vh;
  background: rgb(0 0 0 / 80%);
  backdrop-filter: blur(0.13rem);
  pointer-events: auto;
}

.ignore-pc-pdf-popover {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 65vh;
  padding: 0.2rem 0 0;
  background: rgb(255 255 255 / 4%);
  color: #fff;
  box-sizing: border-box;
  pointer-events: auto;
  overflow: hidden;
  border-radius: 0.3rem;
  border: 1px solid rgb(255 255 255 / 10%);
  backdrop-filter: blur(0.13rem);

  &::before {
    content: '';
    position: absolute;
    top: -0.94rem;
    left: -0.93rem;
    width: 1.87rem;
    height: 1.87rem;
    filter: blur(1.085rem);
    background: #6daaff;
  }
}

.el-popover__title {
  padding: 0 0.32rem;
  color: #fff;
  font-size: 0.22rem;
  font-weight: 600;
  text-align: center;
  margin-bottom: 0.16rem;
  flex-shrink: 0;
  font-style: normal;
  line-height: normal;
}

.pdf-preview-container {
  position: relative;
  flex: 1;
  padding: 0 0.32rem;
  min-height: 0;
  overflow: auto;

  // 美化滚动条
  &::-webkit-scrollbar {
    width: 0.06rem;
  }

  &::-webkit-scrollbar-thumb {
    background-color: rgb(255 255 255 / 30%);
    border-radius: 0.03rem;
  }

  &::-webkit-scrollbar-track {
    background-color: rgb(255 255 255 / 10%);
    border-radius: 0.03rem;
  }
}

.pdf-container {
  width: 100%;
  height: 100%;
  background: transparent;

  :deep(.pdfjs),
  :deep(.pdfh5-container) {
    width: 100% !important;
    height: 100% !important;
    background: transparent !important;
  }

  :deep(canvas) {
    background: #fff !important;
  }

  :deep(.page) {
    margin: 0 auto 0.2rem;
    background: #fff !important;
    box-shadow: 0 2px 8px rgb(0 0 0 / 10%);
    border-radius: 0.04rem;

    &:last-child {
      margin-bottom: 0;
    }
  }
}

.pc-popover-close {
  position: absolute;
  top: 0.16rem;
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

.popover-footer {
  flex-shrink: 0;
  display: flex;
  justify-content: center;
  padding: 0.24rem 0.32rem;
  border-top: 1px solid rgb(255 255 255 / 10%);
}

.submit-button {
  min-width: 1.2rem;
  height: 0.4rem;
  padding: 0 0.24rem;
  background-color: #fff;
  color: #0f172a;
  border: none;
  border-radius: 0.2rem;
  cursor: pointer;
  font-size: 0.16rem;
  font-weight: 600;
  transition:
    background-color 0.3s,
    transform 0.2s;

  &:hover {
    background-color: #f0f0f0;
    transform: scale(1.05);
  }
}

// 响应式设计
@media (width <= 768px) {
  .ignore-pc-pdf-popover {
    width: 90vw !important;
    height: 70vh;
    padding-top: 0.2rem;
    border-radius: 0.2rem;
  }

  .el-popover__title {
    padding: 0 0.2rem;
    font-size: 0.2rem;
    margin-bottom: 0.12rem;
  }

  .pdf-preview-container {
    padding: 0 0.2rem;
  }

  .pc-popover-close {
    top: 0.1rem;
    right: 0.1rem;
    padding: 0.06rem;
    font-size: 0.18rem;
  }

  .popover-footer {
    padding: 0.2rem;
  }

  .submit-button {
    height: 0.35rem;
    font-size: 0.14rem;
  }
}

@media (width <= 480px) {
  .ignore-pc-pdf-popover {
    width: 95vw !important;
    height: 75vh;
    padding-top: 0.16rem;
    border-radius: 0.16rem;
  }

  .el-popover__title {
    padding: 0 0.16rem;
    font-size: 0.18rem;
  }

  .pdf-preview-container {
    padding: 0 0.16rem;
  }

  .popover-footer {
    padding: 0.16rem;
  }

  .submit-button {
    height: 0.32rem;
    font-size: 0.13rem;
  }
}
</style>
