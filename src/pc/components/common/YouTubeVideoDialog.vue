<template>
  <div v-if="dialogVisible" class="youtube-video-dialog-wrapper">
    <!-- 全屏遮罩层 -->
    <div class="youtube-popover-overlay" @click="handleClose"></div>

    <!-- 居中弹窗 -->
    <div class="youtube-video-popover" @click.stop>
      <!-- 关闭按钮 -->
      <div class="youtube-popover-close" @click="handleClose">
        <el-icon><Close /></el-icon>
      </div>

      <!-- 视频容器 -->
      <div class="youtube-video-container">
        <iframe
          v-if="youtubeEmbedUrl"
          class="video-player"
          :src="youtubeEmbedUrl"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
        ></iframe>
      </div>

      <!-- 按钮容器（如果需要的话） -->
      <div v-if="showUnderstoodButton" class="button-container">
        <button class="understood-btn" @click="handleUnderstoodClick">
          {{ understoodText }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Close } from '@element-plus/icons-vue'

const { t } = useI18n()

const props = defineProps({
  visible: {
    type: Boolean,
    required: true
  },
  videoUrl: {
    type: String,
    required: true
  },
  showUnderstoodButton: {
    type: Boolean,
    default: false
  },
  understoodText: {
    type: String,
    default: 'I understand'
  }
})

const emit = defineEmits(['update:visible', 'understood'])

const dialogVisible = ref(props.visible)

// 提取YouTube视频ID
const extractYouTubeVideoId = url => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  const match = url.match(regExp)
  return match && match[2].length === 11 ? match[2] : null
}

// YouTube嵌入URL
const youtubeEmbedUrl = computed(() => {
  if (!props.videoUrl) return ''

  const videoId = extractYouTubeVideoId(props.videoUrl)
  if (videoId) {
    return `https://www.youtube.com/embed/${videoId}?enablejsapi=1&rel=0&modestbranding=1&autoplay=1`
  }
  return ''
})

watch(
  () => props.visible,
  newVal => {
    dialogVisible.value = newVal
  }
)

const handleClose = () => {
  emit('update:visible', false)
}

const handleUnderstoodClick = () => {
  emit('understood')
  emit('update:visible', false)
}
</script>

<style lang="scss" scoped>
.youtube-video-dialog-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 2999;
  width: 100vw;
  height: 100vh;
  pointer-events: auto;
}

.youtube-popover-overlay {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 2999;
  width: 100vw;
  height: 100vh;
  background: rgb(0 0 0 / 80%);
  pointer-events: auto;
}

.youtube-video-popover {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 3000;
  display: flex;
  flex-direction: column;
  width: 9.6rem;
  height: auto;
  padding: 0.4rem 0.3rem 0.3rem;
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

  .youtube-popover-close {
    position: absolute;
    top: 0.12rem;
    right: 0.12rem;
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

  .youtube-video-container {
    position: relative;
    overflow: hidden;
    width: 100%;
    margin-top: 0.2rem; /* 为关闭按钮留出空间 */
    padding-top: 56.25%; /* 16:9 Aspect Ratio */
    border-radius: 0.08rem;
    background-color: #000;

    .video-player {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: none;
      border-radius: 0.08rem;
    }
  }

  .button-container {
    display: flex;
    justify-content: center;
    margin-top: 0.24rem;
    padding: 0 0.16rem;

    .understood-btn {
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
  }
}

/* 响应式适配 */
@media (width <= 768px) {
  .youtube-video-popover {
    width: 90vw;
    max-width: 90vw;
    padding: 0.3rem 0.2rem 0.2rem;
    border-radius: 0.2rem;

    .youtube-popover-close {
      top: 0.08rem;
      right: 0.08rem;
      padding: 0.06rem;
      font-size: 0.18rem;
    }

    .youtube-video-container {
      margin-top: 0.08rem;
    }

    .button-container {
      padding: 0 0.1rem;
      margin-top: 0.2rem;

      .understood-btn {
        height: 0.35rem;
        font-size: 0.14rem;
      }
    }
  }
}

@media (width <= 480px) {
  .youtube-video-popover {
    width: 95vw;
    padding: 0.25rem 0.15rem 0.15rem;
    border-radius: 0.16rem;

    .youtube-popover-close {
      top: 0.06rem;
      right: 0.06rem;
    }

    .youtube-video-container {
      margin-top: 0.06rem;
    }

    .understood-btn {
      height: 0.32rem;
      font-size: 0.13rem;
    }
  }
}
</style>
