<template>
  <section class="rewarding-traders-section">
    <motion.h2
      class="section-title"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }"
    >
      Rewarding V Prop Traders
    </motion.h2>

    <motion.div
      class="content-wrapper"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.3 } }"
    >
      <!-- Left side: Video Swiper -->
      <div class="video-section">
        <!-- Video Swiper - 只在非播放状态和非加载状态显示 -->
        <swiper
          v-show="!isPlaying && !isVideoLoading"
          class="video-swiper"
          :modules="[Autoplay, Pagination]"
          :slides-per-view="1"
          :loop="true"
          :autoplay="{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
          }"
          :navigation="false"
          :pagination="{ clickable: true }"
          :speed="1000"
          ref="videoSwiperRef"
          :key="videoSwiperKey"
        >
          <swiper-slide v-for="(video, index) in pcVideoDataList" :key="index">
            <div class="video-cover" @click="playVideo(video.videoUrl)">
              <img :src="video.picUrl" :alt="`Video ${index + 1}`" class="cover-image" />
              <motion.img
                :src="playButton"
                alt="Play Video"
                class="play-button"
                :initial="{ scale: 1 }"
                :while-hover="{ scale: 1.1 }"
                :transition="{ type: 'spring', stiffness: 300 }"
              />
            </div>
          </swiper-slide>
        </swiper>

        <!-- 加载状态 -->
        <div v-show="isVideoLoading" class="video-loading">
          <div class="loading-spinner"></div>
          <p class="loading-text">Loading video...</p>
        </div>

        <!-- YouTube iframe - 只在播放状态显示 -->
        <iframe
          v-show="isPlaying"
          ref="youtubePlayer"
          id="youtube-player-iframe"
          class="video-player"
          :src="youtubeIframeSrc"
          title="YouTube video player"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
        ></iframe>
      </div>

      <!-- Right side: Traders list -->
      <swiper
        class="traders-list"
        v-loading="loading"
        :modules="[Autoplay]"
        direction="vertical"
        :slides-per-view="5"
        :space-between="12"
        :loop="true"
        :autoplay="{
          delay: 0,
          disableOnInteraction: false,
          pauseOnMouseEnter: true
        }"
        :speed="4000"
        ref="swiperRef"
        :key="swiperKey"
      >
        <swiper-slide v-for="trader in tradersDataList" :key="trader.id">
          <a
            v-if="trader.trxHash"
            :href="trader.trxHash"
            target="_blank"
            rel="noopener noreferrer"
            class="trader-card is-link"
          >
            <img :src="logoBlue" :alt="trader.name" class="trader-avatar" />
            <div class="trader-info">
              <p class="trader-name">{{ trader.name }}</p>
              <div class="trader-meta">
                <p class="trader-time">{{ formatPayoutTime(trader.payoutTime) }}</p>
                <span
                  v-if="trader.countryCode"
                  :class="['flag-icon', `flag-icon-${trader.countryCode.toLowerCase()}`]"
                ></span>
              </div>
            </div>
            <div class="trader-payout">
              <p class="trader-reward">${{ formatNumber(trader.payout) }}</p>
              <el-icon class="trader-details-link" size="14"><ArrowRight /></el-icon>
            </div>
          </a>
          <div v-else class="trader-card">
            <img :src="logoBlue" :alt="trader.name" class="trader-avatar" />
            <div class="trader-info">
              <p class="trader-name">{{ trader.name }}</p>
              <div class="trader-meta">
                <p class="trader-time">{{ formatPayoutTime(trader.payoutTime) }}</p>
                <span
                  v-if="trader.countryCode"
                  :class="['flag-icon', `flag-icon-${trader.countryCode.toLowerCase()}`]"
                ></span>
              </div>
            </div>
            <div class="trader-payout">
              <p class="trader-reward">${{ formatNumber(trader.payout) }}</p>
            </div>
          </div>
        </swiper-slide>
      </swiper>
    </motion.div>
  </section>
</template>

<script setup>
import { ref, watch, nextTick, onMounted, onUnmounted, computed } from 'vue'
import { motion } from 'motion-v'
import { useHomeDataStore } from '@/stores/home-data'
import { storeToRefs } from 'pinia'
// Import Swiper Vue.js components
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, Pagination } from 'swiper/modules'
// Import Swiper styles
import 'swiper/css'
import 'swiper/css/pagination'
import { ElIcon } from 'element-plus'
import { ArrowRight } from '@element-plus/icons-vue'

import playButton from '@/assets/images/home/btn-video-play.png'
import logoBlue from '@/assets/images/logo/logo-blue.png'
import { trackType3 } from '@/server/api/save-event-tracking-log'

defineOptions({
  name: 'RewardingTradersSection'
})

const homeDataStore = useHomeDataStore()
const { loading } = storeToRefs(homeDataStore)

// 视频数据列表
const pcVideoDataList = ref([])
// 视频播放状态
const isPlaying = ref(false)
// 添加加载状态
const isVideoLoading = ref(false)
// 当前播放的视频URL
const currentVideoUrl = ref('')
// YouTube iframe引用
const youtubePlayer = ref(null)

// YouTube API相关
let youtubeAPIReady = false
let player = null
let observer = null

// 计算YouTube iframe src
const youtubeIframeSrc = computed(() => {
  if (!currentVideoUrl.value) return ''

  // 从YouTube URL中提取视频ID
  const extractVideoId = url => {
    const regex =
      /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/
    const match = url.match(regex)
    return match ? match[1] : ''
  }

  const videoId = extractVideoId(currentVideoUrl.value)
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
const playVideo = videoUrl => {
  // 添加视频播放埋点
  trackType3._trackVideoPlay()

  currentVideoUrl.value = videoUrl
  // 首先显示加载状态，而不是立即切换到播放状态
  isVideoLoading.value = true
  isPlaying.value = false

  // 停止视频Swiper的autoplay
  if (videoSwiperRef.value && videoSwiperRef.value.swiper) {
    videoSwiperRef.value.swiper.autoplay.stop()
  }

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
  currentVideoUrl.value = ''

  // 强制重新渲染视频Swiper以确保autoplay正确恢复
  videoSwiperKey.value++

  // 恢复视频Swiper的autoplay
  nextTick(() => {
    setTimeout(() => {
      restartVideoAutoplay()
    }, 300) // 给重新渲染更多时间
  })
}

// 暂停YouTube视频
const pauseYouTubeVideo = () => {
  if (player && player.pauseVideo) {
    player.pauseVideo()
  }
}

// 恢复YouTube视频播放
const resumeYouTubeVideo = () => {
  if (player && player.playVideo) {
    player.playVideo()
  }
}

// 添加 Swiper 实例引用
const swiperRef = ref(null)
// 添加 key 用于强制重新渲染
const swiperKey = ref(0)

// 添加视频Swiper实例引用
const videoSwiperRef = ref(null)
// 添加视频Swiper key
const videoSwiperKey = ref(0)

// 定义默认数据
const tradersDataList = ref([])

// 格式化数字为千分位
const formatNumber = num => {
  if (!num) return '0'
  return num.toLocaleString()
}

// 格式化payoutTime
const formatPayoutTime = timeStr => {
  if (!timeStr) return ''
  const date = new Date(timeStr)
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  })
}

// 重新启动 autoplay 的方法
const restartAutoplay = () => {
  nextTick(() => {
    if (swiperRef.value && swiperRef.value.swiper) {
      const swiper = swiperRef.value.swiper
      swiper.autoplay.stop()
      swiper.autoplay.start()
    }
  })
}

// 重新启动视频Swiper autoplay的方法
const restartVideoAutoplay = () => {
  nextTick(() => {
    setTimeout(() => {
      console.log('videoSwiperRef.value: ', videoSwiperRef.value)
      if (videoSwiperRef.value && videoSwiperRef.value.swiper) {
        const swiper = videoSwiperRef.value.swiper
        console.log('swiper instance found, restarting autoplay')
        swiper.autoplay.stop()
        swiper.autoplay.start()
      } else {
        console.log('swiper instance not found')
      }
    }, 200) // 给足够时间让DOM完全更新
  })
}

// 组件挂载时启动 autoplay
onMounted(() => {
  // 立即尝试启动交易者列表autoplay
  restartAutoplay()

  // 立即尝试启动视频autoplay
  restartVideoAutoplay()

  // 延迟 1 秒后再次尝试，确保数据加载完成
  // setTimeout(() => {
  //   restartAutoplay()
  //   restartVideoAutoplay()
  // }, 1000)

  // 预加载YouTube API
  loadYouTubeAPI()

  // Intersection Observer for video section - 控制视频播放/暂停
  const videoSection = document.querySelector('.video-section')
  if (videoSection) {
    const options = {
      threshold: 0.3 // 当少于30%可见时暂停视频
    }

    observer = new IntersectionObserver(([entry]) => {
      if (isPlaying.value) {
        if (!entry.isIntersecting) {
          // 滚动出视窗时回到封面滚动状态
          stopVideo()
        }
      }
    }, options)

    observer.observe(videoSection)
  }
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
  }

  // 清理YouTube播放器
  if (player && player.destroy) {
    player.destroy()
  }

  // 清理全局回调
  if (window.onYouTubeIframeAPIReady) {
    window.onYouTubeIframeAPIReady = null
  }
})

// 监听payoutData数据变化
watch(
  () => homeDataStore.homeData?.payoutData,
  newPayoutData => {
    if (newPayoutData && newPayoutData.length > 0) {
      tradersDataList.value = newPayoutData.map(item => ({
        ...item,
        country: item.country || { code: 'us' } // Mock data for country
      }))
      // 更新 key 强制重新渲染
      swiperKey.value++
      // 数据更新后重新启动 autoplay
      restartAutoplay()
    }
  },
  { immediate: true, deep: true }
)

// 监听pcVideoData数据变化
watch(
  () => homeDataStore.homeData?.pcVideoData,
  newPcVideoData => {
    if (newPcVideoData && newPcVideoData.length > 0) {
      pcVideoDataList.value = newPcVideoData
      videoSwiperKey.value++
      // 数据更新后重新启动视频autoplay
      nextTick(() => {
        setTimeout(() => {
          restartVideoAutoplay()
        }, 500) // 给重新渲染足够时间
      })
    }
  },
  { immediate: true, deep: true }
)
</script>

<style lang="scss" scoped>
.rewarding-traders-section {
  max-width: 11.6rem;
  margin: 1rem auto;
}

.section-title {
  margin-bottom: 0.6rem;
  text-align: center;
}

.content-wrapper {
  display: flex;
  gap: 0.24rem;
  color: #fff;
}

.video-section {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 7.84rem;
  height: 4.62rem;
  overflow: hidden;
  cursor: pointer;
  border-radius: 0.2rem;
  border: 0.01rem solid rgb(76 84 100 / 50%);
}

.video-swiper {
  width: 100%;
  height: 100%;

  :deep(.swiper-pagination) {
    bottom: 0.1rem;

    .swiper-pagination-bullet {
      width: 0.08rem;
      height: 0.08rem;
      margin: 0 0.04rem;
      background-color: rgb(255 255 255 / 50%);
      opacity: 1;

      &.swiper-pagination-bullet-active {
        background-color: #3b76ec;
      }
    }
  }
}

.video-cover {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  cursor: pointer;
}

.cover-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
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

.play-button {
  z-index: 3;
  width: 0.8rem;
  height: 0.8rem;
  cursor: pointer;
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

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

.traders-list {
  position: relative;
  flex: 1;
  height: 4.62rem;
  overflow: hidden;

  &::before {
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 2;
    height: 0.4rem;
    background: linear-gradient(to bottom, rgb(3 6 12 / 80%) 5%, transparent);
    content: '';
    pointer-events: none;
  }

  &::after {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 2;
    height: 0.4rem;
    background: linear-gradient(to top, rgb(3 6 12 / 80%) 5%, transparent);
    content: '';
    pointer-events: none;
  }
}

.trader-card {
  position: relative;
  display: flex;
  gap: 0.12rem;
  padding: 0.16rem;
  border-radius: 0.1rem;
  border: 1px solid rgb(255 255 255 / 16%);
  background: linear-gradient(90deg, #000816 0%, #04122e 100%);

  &::before {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 1.42rem;
    height: 0.01rem;
    background: linear-gradient(
      90deg,
      rgb(40 48 100 / 0%) 0%,
      #eaedff 10.58%,
      rgb(255 246 164 / 30%) 23.08%,
      rgb(47 92 255 / 58%) 40.87%,
      rgb(40 48 100 / 0%) 100%
    );
    box-shadow: 0 0 12.8px 0 rgb(115 99 255 / 50%);
  }
}

.trader-card.is-link {
  cursor: pointer;
  text-decoration: none;

  &:hover {
    border-color: rgb(255 255 255 / 40%);
  }
}

.trader-avatar {
  width: 0.48rem;
  height: 0.48rem;
  border-radius: 50%;
}

.trader-info {
  flex-grow: 1;

  .trader-name {
    color: #fff;
    font-size: 0.16rem;
    font-weight: 500;
    max-width: 1.8rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .trader-meta {
    display: flex;
    align-items: center;
    gap: 0.08rem;
  }

  .trader-time {
    color: $primary-light-blue;
    font-size: 0.14rem;
    font-weight: 400;
    font-style: normal;
    line-height: 20px;
  }
}

.trader-payout {
  text-align: right;
}

.trader-reward {
  color: #3b76ec;
  font-size: 0.16rem;
  font-weight: 800;
  font-style: normal;
  line-height: 24px;
}

.trader-details-link {
  margin-top: 0.08rem;
  color: rgb(255 255 255 / 80%);
  font-size: 0.14rem;
  font-weight: 400;
  line-height: 20px;
  text-decoration: none;
}

@media (width <= 1024px) {
  .content-wrapper {
    flex-direction: column;
  }

  .video-section {
    width: 100%;
    height: auto;
    aspect-ratio: 7.84 / 4.62;
    padding: 0;
  }

  .traders-list {
    flex: none;
    width: 100%;
    height: 4.62rem;
  }
}
</style>
