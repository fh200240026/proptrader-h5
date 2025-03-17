<template>
  <div class="trader-testimonials">
    <h2 class="section-title">{{ t('HOME.TRADER_TESTIMONIALS.TITLE') }}{{ currentIndex }}</h2>
    <div class="testimonials-slider" ref="sliderRef">
      <div
        v-for="(trader, index) in videoData"
        :key="index"
        class="testimonial-card"
        :class="{ active: currentIndex === index }"
        @click="setActiveCard(index)"
        ref="cardRefs"
      >
        <div class="video-preview">
          <img :src="trader.picUrl" class="trader-image" alt="trader" />
          <div class="play-button" @click.stop="playVideo(trader.videoUrl)">
            <img src="@/assets/images/home/home-video-start@2x.png" class="play-icon" />
          </div>
        </div>
        <div class="trader-info">
          <div class="name-country">
            <span
              v-if="trader.countryCode"
              :class="['flag-icon', `flag-icon-${trader.countryCode.toLowerCase()}`]"
            ></span>
            <span class="name">{{ trader.name }}</span>
          </div>
          <span class="payout">{{
            t('HOME.TRADER_TESTIMONIALS.PAYOUT', { amount: trader.payout?.toLocaleString() || '0' })
          }}</span>
        </div>
      </div>
    </div>
    <div class="button-container">
      <StartChallengeButton />
    </div>

    <!-- 视频播放器组件 -->
    <VideoPlayer
      v-model:visible="videoPlayerVisible"
      :video-url="currentVideoUrl"
      @close="closeVideoPlayer"
    />
  </div>
</template>

<script setup>
import { computed, ref, onMounted, onBeforeUnmount, nextTick, watch } from 'vue'
import { useHomeDataStore } from '@/stores/home-data'
import { useI18n } from 'vue-i18n'
import StartChallengeButton from '@/views/home/main/components/StartChallengeButton.vue'
import VideoPlayer from '@/components/common/VideoPlayer.vue'

defineOptions({
  name: 'TraderTestimonials'
})

const homeDataStore = useHomeDataStore()
const { t } = useI18n()
const videoData = computed(() => homeDataStore.homeData?.videoData || [])

const currentIndex = ref(1) // 默认中间卡片为活跃状态
const sliderRef = ref(null)
const cardRefs = ref([])

// 视频播放相关状态
const videoPlayerVisible = ref(false)
const currentVideoUrl = ref('')

// 播放视频
const playVideo = videoUrl => {
  if (!videoUrl) return
  currentVideoUrl.value = videoUrl
  videoPlayerVisible.value = true
}

// 关闭视频播放器
const closeVideoPlayer = () => {
  videoPlayerVisible.value = false
  currentVideoUrl.value = ''
}

// 防抖函数
const debounce = (fn, delay) => {
  let timer = null
  return function (...args) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      fn.apply(this, args)
    }, delay)
  }
}

// 设置活跃卡片并滚动到中间
const setActiveCard = index => {
  currentIndex.value = index
  scrollToCard(index)
}

// 滚动到指定卡片
const scrollToCard = index => {
  if (!cardRefs.value.length) return

  const card = cardRefs.value[index]
  if (!card || !sliderRef.value) return

  // 计算需要滚动的位置，使卡片居中
  const cardRect = card.getBoundingClientRect()
  const sliderRect = sliderRef.value.getBoundingClientRect()

  const scrollLeft = card.offsetLeft - sliderRect.width / 2 + cardRect.width / 2
  sliderRef.value.scrollTo({
    left: scrollLeft,
    behavior: 'smooth'
  })
}

// 处理滚动事件
const handleScroll = () => {
  if (!sliderRef.value || !cardRefs.value.length) return

  const sliderRect = sliderRef.value.getBoundingClientRect()
  const centerX = sliderRect.left + sliderRect.width / 2

  // 找到最接近中心的卡片
  let closestCard = null
  let minDistance = Infinity

  cardRefs.value.forEach((card, index) => {
    const cardRect = card.getBoundingClientRect()
    const cardCenter = cardRect.left + cardRect.width / 2
    const distance = Math.abs(cardCenter - centerX)

    if (distance < minDistance) {
      minDistance = distance
      closestCard = index
    }
  })

  if (closestCard !== null) {
    currentIndex.value = closestCard
  }
}

const setDefaultIndex = () => {
  currentIndex.value = 1
  nextTick(() => {
    scrollToCard(currentIndex.value)
  })
}

watch(
  () => videoData.value.length,
  newLength => {
    if (newLength > 0) {
      setDefaultIndex()
    }
  },
  { immediate: true, deep: true }
)

onActivated(() => {
  setDefaultIndex()
})

onMounted(() => {
  sliderRef.value?.addEventListener('scroll', handleScroll)
})

onBeforeUnmount(() => {
  sliderRef.value?.removeEventListener('scroll', handleScroll)
})
</script>

<style lang="scss" scoped>
.trader-testimonials {
  position: relative;
  margin-top: -15px;
  padding: 52px 16px 0;
  overflow: hidden;
  margin-left: auto;
  margin-right: auto;

  &::before {
    position: absolute;
    top: 0;
    left: -44px;
    z-index: -1;
    width: 419px;
    height: 289px;
    content: '';
    background-image: url('@/assets/images/home/home-background-traders@2x.png');
    background-size: 100% 100%;
    background-position: top center;
    background-repeat: no-repeat;
  }

  .section-title {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 10px 0;
    color: #fff;
    font-family: $font-family-sf;
    font-size: 22px;
    font-weight: 800;
    text-align: center;
    margin-bottom: 16px;
  }

  .testimonials-slider {
    position: relative;
    display: flex;
    align-items: center;
    height: 190px;
    margin: 0 -16px;
    padding: 0 16px;
    overflow-x: auto;
    gap: 12px;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;

    /* 隐藏滚动条 */
    &::-webkit-scrollbar {
      display: none;
    }

    .testimonial-card {
      position: relative;
      flex: 0 0 140px;
      width: 140px;
      height: 170px;
      border-radius: 8px;
      overflow: hidden;
      scroll-snap-align: center;
      transition: all 0.3s ease;
      transform-origin: center;
      background: linear-gradient(0deg, #000 0%, rgb(0 0 0 / 0%) 88%, rgb(216 216 216 / 0%) 88%);

      &.active {
        height: 190px;
      }

      .video-preview {
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100%;
        background-size: cover;
        background-position: center;
        transition: height 0.3s ease;

        .trader-image {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .play-button {
          position: relative;
          z-index: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background-color: rgb(0 0 0 / 40%);
          cursor: pointer;
          transition: transform 0.2s;

          &:hover {
            transform: scale(1.1);
          }

          .play-icon {
            position: relative;
            width: 38px;
            height: 38px;
          }
        }
      }

      .trader-info {
        position: absolute;
        right: 0;
        bottom: 0;
        left: 0;
        display: flex;
        flex-direction: column;
        justify-content: end;
        align-items: start;
        height: 100%;
        padding: 10px;
        background: linear-gradient(0deg, #000 0%, rgb(0 0 0 / 0%) 88%, rgb(216 216 216 / 0%) 88%);

        .name-country {
          display: flex;
          align-items: center;
          gap: 4px;
          color: #fff;

          .flag-icon {
            display: inline-block;
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;
            overflow: hidden;
            background-origin: content-box;
            padding: 1px;
            background-color: #fff;
            box-sizing: border-box;
          }
        }

        .name {
          font-family: $font-family-sf;
          font-size: 13px;
          font-weight: 600;
        }

        .payout {
          color: #fff;
          font-family: $font-family-sf;
          font-size: 10px;
        }
      }
    }
  }

  .button-container {
    position: relative;
    z-index: 1;
    display: flex;
    justify-content: center;
    margin-top: 24px;
    padding: 0 16px;
  }
}
</style>
