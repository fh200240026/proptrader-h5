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
      <!-- Left side: Video -->
      <div class="video-section">
        <video
          ref="videoPlayer"
          class="video-player"
          poster="https://v-prop.s3.us-east-1.amazonaws.com/D20250716s.jpg"
          @click="toggleVideo"
          @ended="videoEnded"
          @pause="showPlayButton = true"
          @play="showPlayButton = false"
          controls
        >
          <source
            src="https://v-prop.s3.us-east-1.amazonaws.com/D20250716video.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
        <motion.img
          v-show="showPlayButton"
          :src="playButton"
          alt="Play Video"
          class="play-button"
          :initial="{ scale: 1 }"
          :while-hover="{ scale: 1.1 }"
          :transition="{ type: 'spring', stiffness: 300 }"
          @click="playVideo"
        />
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
import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { motion } from 'motion-v'
import { useHomeDataStore } from '@/stores/home-data'
import { storeToRefs } from 'pinia'
// Import Swiper Vue.js components
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay } from 'swiper/modules'
// Import Swiper styles
import 'swiper/css'
import { ElIcon } from 'element-plus'
import { ArrowRight } from '@element-plus/icons-vue'

import playButton from '@/assets/images/home/btn-video-play.png'
import logoBlue from '@/assets/images/logo/logo-blue.png'

defineOptions({
  name: 'RewardingTradersSection'
})

const homeDataStore = useHomeDataStore()
const { loading } = storeToRefs(homeDataStore)

// Video player functionality
const videoPlayer = ref(null)
const showPlayButton = ref(true)

let observer = null

const playVideo = event => {
  event.stopPropagation()
  if (videoPlayer.value) {
    videoPlayer.value.play()
    showPlayButton.value = false
  }
}

const toggleVideo = () => {
  if (videoPlayer.value) {
    if (videoPlayer.value.paused) {
      videoPlayer.value.play()
      showPlayButton.value = false
    } else {
      videoPlayer.value.pause()
      showPlayButton.value = true
    }
  }
}

const videoEnded = () => {
  showPlayButton.value = true
  if (videoPlayer.value) {
    videoPlayer.value.currentTime = 0
  }
}

// 添加 Swiper 实例引用
const swiperRef = ref(null)
// 添加 key 用于强制重新渲染
const swiperKey = ref(0)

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

// 组件挂载时启动 autoplay
onMounted(() => {
  // 立即尝试启动
  restartAutoplay()

  // 延迟 1 秒后再次尝试，确保数据加载完成
  setTimeout(() => {
    restartAutoplay()
  }, 1000)

  // Intersection Observer for video pausing
  if (videoPlayer.value) {
    const options = {
      threshold: 0.5 // Pause when less than 50% of the video is visible
    }

    observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        if (videoPlayer.value && !videoPlayer.value.paused) {
          videoPlayer.value.pause()
        }
      }
    }, options)

    observer.observe(videoPlayer.value)
  }
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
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
  padding: 0.4rem;
  overflow: hidden;
  cursor: pointer;
}

.video-player {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.play-button {
  z-index: 2;
  width: 0.8rem;
  height: 0.8rem;
  cursor: pointer;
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
    color: #8297c0;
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
