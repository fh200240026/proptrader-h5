<template>
  <teleport to="body">
    <div class="ignore-video-player-modal" v-if="visible">
      <div class="modal-content">
        <img
          class="close-btn"
          src="@/assets/images/icon_close@2x.png"
          alt="close"
          @click="closeModal"
        />
        <!-- 加载状态 -->
        <div v-show="isVideoLoading" class="video-loading">
          <div class="loading-spinner"></div>
          <p class="loading-text">Loading video...</p>
        </div>

        <!-- YouTube iframe - 只在播放状态显示 -->
        <iframe
          v-show="isPlaying"
          :ref="el => (youtubePlayer = el)"
          id="youtube-player-iframe"
          class="video-player"
          :src="youtubeIframeSrc"
          title="YouTube video player"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
        ></iframe>
      </div>
    </div>
  </teleport>
</template>

<script setup>
import { ref, watch, nextTick, onUnmounted, computed } from 'vue'
import { trackType3 } from '@/server/api/save-event-tracking-log'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  videoUrl: {
    type: String,
    default: ''
  }
  // closeIconUrl: {
  //   type: String,
  //   default: ''
  // }
})

const emit = defineEmits(['update:visible', 'close'])

// 视频播放状态
const isPlaying = ref(false)
// 添加加载状态
const isVideoLoading = ref(false)
// YouTube iframe引用
const youtubePlayer = ref(null)

// YouTube API相关
let youtubeAPIReady = false
let player = null

// 计算YouTube iframe src
const youtubeIframeSrc = computed(() => {
  if (!props.videoUrl) return ''

  // 从YouTube URL中提取视频ID
  const extractVideoId = url => {
    const regex =
      /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/
    const match = url.match(regex)
    return match ? match[1] : ''
  }

  const videoId = extractVideoId(props.videoUrl)
  return videoId
    ? `https://www.youtube.com/embed/${videoId}?enablejsapi=1&rel=0&modestbranding=1&autoplay=1`
    : ''
})

// 加载YouTube iframe API
const loadYouTubeAPI = () => {
  if (window.YT && window.YT.Player) {
    youtubeAPIReady = true
    return
  }

  const tag = document.createElement('script')
  tag.src = 'https://www.youtube.com/iframe_api'
  const firstScriptTag = document.getElementsByTagName('script')[0]
  firstScriptTag.parentNode.insertBefore(tag, firstScriptTag)

  window.onYouTubeIframeAPIReady = () => {
    youtubeAPIReady = true
    if (isVideoLoading.value || isPlaying.value) {
      setTimeout(() => {
        initPlayer()
      }, 200)
    }
  }
}

// 初始化YouTube播放器
const initPlayer = () => {
  if (!youtubeAPIReady || (!isVideoLoading.value && !isPlaying.value)) return

  player = new window.YT.Player('youtube-player-iframe', {
    events: {
      onReady: event => {
        // 播放器准备好了，隐藏加载状态，显示播放器
        isVideoLoading.value = false
        isPlaying.value = true
        event.target.playVideo()
      },
      onStateChange: event => {
        // 当视频结束时重新显示封面并恢复Swiper滚动
        if (event.data === window.YT.PlayerState.ENDED) {
          stopVideo()
        }
        // 当视频开始播放时，确保加载状态已隐藏
        if (event.data === window.YT.PlayerState.PLAYING) {
          isVideoLoading.value = false
        }
      }
    }
  })
}

// 播放视频
const playVideo = () => {
  // 添加视频播放埋点
  trackType3._trackVideoPlay()
  // 首先显示加载状态，而不是立即切换到播放状态
  isVideoLoading.value = true
  isPlaying.value = false

  nextTick(() => {
    setTimeout(() => {
      if (youtubeAPIReady) {
        initPlayer()
      } else {
        loadYouTubeAPI()
      }
    }, 100)
  })
}

// 停止视频播放
const stopVideo = () => {
  isPlaying.value = false
  isVideoLoading.value = false
  props.videoUrl = ''

  // 强制重新渲染视频Swiper以确保autoplay正确恢复
  videoSwiperKey.value++

  // 恢复视频Swiper的autoplay
  nextTick(() => {
    setTimeout(() => {
      restartVideoAutoplay()
    }, 300) // 给重新渲染更多时间
  })
}

// 关闭模态框
const closeModal = () => {
  emit('update:visible', false)
  emit('close')
}

// 监听可见性变化
watch(
  () => props.visible,
  newVal => {
    if (newVal) {
      // 当模态框显示时，尝试播放视频
      setTimeout(() => {
        playVideo()
      }, 100)
    }
  }
)

// 确保在组件卸载时暂停视频
onUnmounted(() => {
  // 清理全局回调
  if (window.onYouTubeIframeAPIReady) {
    window.onYouTubeIframeAPIReady = null
  }
})
</script>

<style lang="scss" scoped>
.ignore-video-player-modal {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 99999;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  background-color: rgb(0 0 0 / 80%);

  .modal-content {
    position: relative;
    display: flex;
    flex-direction: column;
    width: 80%;
    height: 40vh;
    background-color: #000;
    border-radius: 8px;
    overflow: visible;

    .close-btn {
      position: absolute;
      top: -50px;
      right: 0;
      z-index: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 28px;
      height: 28px;

      // background-color: rgb(0 0 0 / 50%);
      border-radius: 50%;
      cursor: pointer;

      img {
        width: 12px;
        height: 12px;
      }

      span {
        color: #fff;
        font-size: 20px;
        font-weight: bold;
        line-height: 1;
      }
    }

    .video-player {
      position: absolute;
      top: 0;
      left: 0;
      z-index: 1;
      width: 100%;
      height: 100%;
      border: none;
    }
    .video-loading {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      width: 100%;
      height: 100%;

      // background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
      background: linear-gradient(90deg, #04122e 0%, #000816 100%);
      color: #fff;
    }

    .loading-spinner {
      width: 0.5rem;
      height: 0.5rem;
      border: 0.03rem solid rgb(255 255 255 / 20%);
      border-top: 0.03rem solid $primary-color;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin-bottom: 0.2rem;
    }

    .loading-text {
      margin: 0;
      color: rgb(255 255 255 / 70%);
      font-size: 0.14rem;
      font-weight: 400;
    }
  }
}
</style>
