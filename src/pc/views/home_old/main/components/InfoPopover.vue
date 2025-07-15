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
        <van-icon name="cross" />
      </div>
      <div class="pc-popover-content-container">
        <div v-if="embedUrl" class="pc-video-container">
          <iframe
            width="560"
            height="315"
            :src="embedUrl"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
          ></iframe>
        </div>
        <div class="pc-popover-content" v-html="content"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch, onMounted, nextTick, onUnmounted } from 'vue'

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
  }
})

const emit = defineEmits(['update:visible'])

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
  width: '800px',
  maxWidth: '50vw',
  maxHeight: '70vh',
  height: 'auto',
  position: 'fixed',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  zIndex: '3000',
  display: 'none'
})

// 监听props.visible的变化，更新本地状态
watch(
  () => props.visible,
  newValue => {
    localVisible.value = newValue

    if (newValue) {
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
  localVisible.value = false
  emit('update:visible', false)
}

// 计算弹窗宽度（基于内容长度自适应）
const calculateWidth = () => {
  const contentLength = props.content?.length || 0
  const titleLength = props.title?.length || 0

  // 综合考虑标题和内容的长度
  const totalLength = Math.max(contentLength, titleLength * 2) // 标题权重更高

  let baseWidth = 400 // 最小宽度

  // 根据内容长度调整基础宽度，更精细化的划分
  if (totalLength > 1200) {
    baseWidth = 900
  } else if (totalLength > 800) {
    baseWidth = 800
  } else if (totalLength > 500) {
    baseWidth = 700
  } else if (totalLength > 300) {
    baseWidth = 600
  } else if (totalLength > 150) {
    baseWidth = 500
  } else if (totalLength > 80) {
    baseWidth = 450
  } else {
    // 短文本时，基于实际内容长度计算，但有最小和最大限制
    const estimatedWidth = Math.max(titleLength * 12 + contentLength * 8, 300)
    baseWidth = Math.min(estimatedWidth, 500)
  }

  // 确保不超过视窗宽度限制
  const maxWidth = window.innerWidth * 0.9
  const minWidth = 300 // 设置最小宽度避免过窄

  if (baseWidth > maxWidth) {
    baseWidth = maxWidth
  }

  if (baseWidth < minWidth) {
    baseWidth = minWidth
  }

  return `${baseWidth}px`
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
})

// 清除事件监听
onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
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
  background: rgb(0 0 0 / 50%);
  backdrop-filter: blur(4px);
  pointer-events: auto;
}

.ignore-pc-info-popover {
  position: relative;
  display: flex;
  flex-direction: column;
  height: auto;
  padding: 20px 0 32px;
  color: #fff;
  max-height: 70vh;
  box-sizing: border-box;
  border-radius: 16px;
  border: 2px solid rgb(255 255 255 / 30%);
  box-shadow: 0 10px 30px rgb(0 0 0 / 30%);
  pointer-events: auto;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    z-index: -1;
    width: 100%;
    height: 100%;
    background: linear-gradient(180deg, $primary-color 0%, #064854 100%);
    border-radius: 16px;
  }

  .el-popover__title {
    color: #fff;
    font-size: 20px;
    font-weight: 600;
    line-height: 28px;
    text-align: center;
    margin-bottom: 16px;
    flex-shrink: 0;
  }

  .pc-popover-content-container {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    max-height: calc(70vh - 100px);
    padding: 0 32px;
    overflow: auto;
  }

  .pc-video-container {
    position: relative;
    overflow: hidden;
    width: 100%;
    padding-top: 56.25%; /* 16:9 Aspect Ratio */
    margin-bottom: 20px;
    border-radius: 8px;
    background-color: #000;

    iframe {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: none;
      border-radius: 8px;
    }
  }

  .pc-popover-content {
    color: #fff;
    font-size: 16px;
    line-height: 1.6;
    opacity: 0.95;
    padding-right: 8px;

    // max-height: calc(70vh - 120px); // 限制最大高度，超出时显示滚动条
    // overflow-y: auto;

    // 美化滚动条
    &::-webkit-scrollbar {
      width: 6px;
    }

    &::-webkit-scrollbar-thumb {
      background-color: rgb(255 255 255 / 30%);
      border-radius: 3px;
    }

    &::-webkit-scrollbar-track {
      background-color: rgb(255 255 255 / 10%);
      border-radius: 3px;
    }
  }

  .pc-popover-close {
    position: absolute;
    top: 5px;
    right: 16px;
    z-index: 10;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 8px;
    color: #fff;
    font-size: 20px;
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

// 响应式设计 - 宽度保持逻辑，高度自适应
// @media (width <= 768px) {
//   .ignore-pc-info-popover {
//     padding: 20px;

//     .el-popover__title {
//       font-size: 18px;
//       padding-right: 25px;
//       margin-bottom: 12px;
//     }

//     .pc-popover-content {
//       font-size: 14px;
//       line-height: 1.5;
//       max-height: calc(80vh - 100px);
//     }

//     .pc-popover-close {
//       top: 12px;
//       right: 12px;
//       padding: 6px;
//       font-size: 18px;
//     }
//   }
// }

// @media (width <= 480px) {
//   .ignore-pc-info-popover {
//     padding: 16px;

//     .el-popover__title {
//       font-size: 16px;
//       margin-bottom: 10px;
//     }

//     .pc-popover-content {
//       font-size: 13px;
//       max-height: calc(80vh - 80px);
//     }

//     .pc-popover-close {
//       top: 10px;
//       right: 10px;
//       padding: 4px;
//       font-size: 16px;
//     }
//   }
// }
</style>
