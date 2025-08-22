<template>
  <div class="info-popover-wrapper" :class="{ 'info-visible': localVisible }">
    <!-- 全屏遮罩层 -->
    <div v-show="localVisible" class="pc-popover-overlay" @click="closePopover"></div>

    <!-- 居中弹窗 -->
    <div
      v-show="localVisible"
      ref="popoverRef"
      class="ignore-pc-info-popover"
      :style="popoverStyle"
    >
      <div class="el-popover__title" v-if="title">{{ title }}</div>
      <div class="pc-popover-close" @click.stop="closePopover">
        <el-icon><Close /></el-icon>
      </div>
      <div class="pc-popover-content-container">
        <div v-if="embedUrl" class="pc-video-container">
          <iframe
            :src="embedUrl"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
          ></iframe>
        </div>
        <div class="pc-popover-content" v-html="content"></div>
      </div>
      <div v-if="confirmText" class="popover-footer">
        <button class="submit-button" @click="handleConfirm">{{ confirmText }}</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch, onMounted, nextTick, onUnmounted } from 'vue'
import { Close } from '@element-plus/icons-vue'

const props = defineProps({
  visible: {
    type: Boolean,
    required: true
  },
  title: {
    type: String,
    default: ''
  },
  content: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'long'
  },
  triggerEl: {
    type: Object,
    default: null
  },
  videoUrl: {
    type: String,
    default: ''
  },
  confirmText: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:visible', 'confirm', 'close'])

// 计算嵌入式视频URL
const embedUrl = computed(() => {
  if (!props.videoUrl) return ''
  try {
    const url = new URL(props.videoUrl)
    if (url.hostname === 'www.youtube.com' || url.hostname === 'youtube.com') {
      const videoId = url.searchParams.get('v')
      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}`
      }
    }
  } catch (e) {
    console.error('Invalid video URL passed to InfoPopover', e)
  }
  return ''
})

// 创建本地状态来跟踪visible的值
const localVisible = ref(props.visible)
// 弹窗DOM引用
const popoverRef = ref(null)
// 弹窗样式 - 改为全屏居中，宽度保持比例，高度自适应内容
const popoverStyle = ref({
  width: '8rem',
  maxWidth: '50vw',
  maxHeight: '80vh',
  height: 'auto',
  position: 'fixed',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  zIndex: '3000',
  display: 'none'
})

const updateMaxWidth = () => {
  popoverStyle.value.maxWidth = window.innerWidth < 768 ? '80vw' : '50vw'
}

// 监听props.visible的变化，更新本地状态
watch(
  () => props.visible,
  newValue => {
    localVisible.value = newValue

    if (newValue) {
      updateMaxWidth()
      // 显示弹窗时，设置宽度（高度自适应）
      nextTick(() => {
        const width = calculateWidth()
        popoverStyle.value = {
          ...popoverStyle.value,
          width: width,
          height: 'auto',
          display: 'block'
        }
      })
    } else {
      // 隐藏弹窗
      popoverStyle.value = {
        ...popoverStyle.value,
        display: 'none'
      }
    }
  }
)

// 专门用于关闭按钮的方法
const closePopover = () => {
  // 发出close事件，用于埋点追踪
  emit('close')
  localVisible.value = false
  emit('update:visible', false)
}

const handleConfirm = () => {
  emit('confirm')
  localVisible.value = false
  emit('update:visible', false)
}

// 计算弹窗宽度（基于内容长度自适应）
const calculateWidth = () => {
  const contentLength = props.content?.length || 0
  const titleLength = props.title?.length || 0

  // 综合考虑标题和内容的长度
  const totalLength = Math.max(contentLength, titleLength * 2) // 标题权重更高

  let baseWidth = 4 // 最小宽度

  // 根据内容长度调整基础宽度，更精细化的划分
  if (totalLength > 1200) {
    baseWidth = 9
  } else if (totalLength > 800) {
    baseWidth = 8
  } else if (totalLength > 500) {
    baseWidth = 7
  } else if (totalLength > 300) {
    baseWidth = 6
  } else if (totalLength > 150) {
    baseWidth = 5
  } else if (totalLength > 80) {
    baseWidth = 4.5
  } else {
    // 短文本时，基于实际内容长度计算，但有最小和最大限制
    const estimatedWidth = Math.max(titleLength * 0.12 + contentLength * 0.08, 3)
    baseWidth = Math.min(estimatedWidth, 5)
  }

  // 确保不超过视窗宽度限制
  const maxWidth = window.innerWidth * 0.9
  const minWidth = 300 // 设置最小宽度避免过窄

  if (baseWidth * 100 > maxWidth) {
    baseWidth = maxWidth / 100
  }

  if (baseWidth * 100 < minWidth) {
    baseWidth = minWidth / 100
  }

  return `${baseWidth}rem`
}

// 计算保持长宽比的尺寸 - 保留用于兼容性，但现在只返回宽度
const calculateSizeWithRatio = () => {
  const width = calculateWidth()
  return {
    width: width,
    height: 'auto' // 高度自适应
  }
}

// 处理ESC键关闭
const handleKeydown = event => {
  if (event.key === 'Escape' && localVisible.value) {
    closePopover()
  }
}

// 监听键盘事件
onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
  window.addEventListener('resize', updateMaxWidth)
  updateMaxWidth()
})

// 清除事件监听
onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('resize', updateMaxWidth)
})

// 根据内容长度计算宽度
const width = computed(() => {
  return calculateWidth()
})
</script>

<style lang="scss" scoped>
.info-popover-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 2999;
  width: 100vw;
  height: 100vh;
  pointer-events: none;

  &.info-visible {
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

  // backdrop-filter: blur(0.04rem);
  pointer-events: auto;
}

.ignore-pc-info-popover {
  position: relative;
  display: flex;
  flex-direction: column;
  height: auto;
  padding: 0.2rem 0 0.32rem;
  background: rgb(255 255 255 / 4%);
  color: #fff;
  max-height: 80vh;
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

  .el-popover__title {
    color: #fff;
    font-size: 0.22rem;
    font-weight: 600;
    text-align: center;
    margin-bottom: 0.16rem;
    flex-shrink: 0;
    font-style: normal;
    line-height: normal;
  }

  .pc-popover-content-container {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    max-height: calc(70vh - 1rem);
    padding: 0 0.32rem;
    overflow: auto;
  }

  .pc-video-container {
    position: relative;
    overflow: hidden;
    width: 100%;
    padding-top: 56.25%; /* 16:9 Aspect Ratio */
    margin-bottom: 0.2rem;
    border-radius: 0.08rem;
    background-color: #000;

    iframe {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: none;
      border-radius: 0.08rem;
    }
  }

  .pc-popover-content {
    color: $primary-light-blue;
    font-size: 0.16rem;

    // opacity: 0.95;
    padding-right: 0.08rem;
    font-style: normal;
    font-weight: 400;
    line-height: 0.26rem; /* 162.5% */

    // max-height: calc(70vh - 120px); // 限制最大高度，超出时显示滚动条
    // overflow-y: auto;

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
}

.popover-footer {
  display: flex;
  justify-content: center;
  margin-top: 0.24rem;
  padding: 0 0.32rem;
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

// 响应式设计 - 宽度保持逻辑，高度自适应
@media (width <= 768px) {
  .ignore-pc-info-popover {
    padding: 0.2rem;
    border-radius: 0.2rem;

    .el-popover__title {
      font-size: 0.2rem;
      margin-bottom: 0.12rem;
    }

    .pc-popover-content-container {
      padding: 0 0.2rem;
    }

    .pc-popover-content {
      font-size: 0.14rem;
      line-height: 1.5;
    }

    .pc-popover-close {
      top: 0.1rem;
      right: 0.1rem;
      padding: 0.06rem;
      font-size: 0.18rem;
    }

    .popover-footer {
      padding: 0 0.2rem;
      margin-top: 0.2rem;
    }

    .submit-button {
      height: 0.35rem;
      font-size: 0.14rem;
    }
  }
}

@media (width <= 480px) {
  .ignore-pc-info-popover {
    padding: 0.16rem;
    border-radius: 0.16rem;

    .el-popover__title {
      font-size: 0.18rem;
    }

    .pc-popover-content-container {
      padding: 0 0.16rem;
    }

    .pc-popover-content {
      font-size: 0.13rem;
      line-height: 1.4;
    }

    .submit-button {
      height: 0.32rem;
      font-size: 0.13rem;
    }
  }
}
</style>
