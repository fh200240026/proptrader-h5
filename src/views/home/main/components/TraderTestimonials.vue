<template>
  <div class="trader-testimonials">
    <h2 class="section-title">{{ t('HOME.TRADER_TESTIMONIALS.TITLE') }}</h2>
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
          <!-- <div class="play-button" @click.stop="playVideo(trader.videoUrl)">
            <img src="@/assets/images/home/home-video-start@2x.png" class="play-icon" />
          </div> -->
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
import {
  computed,
  ref,
  onMounted,
  onBeforeUnmount,
  nextTick,
  watch,
  onActivated,
  onDeactivated
} from 'vue'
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

// 自动滚动相关状态
const animationFrameId = ref(null)
const isSliderHovered = ref(false)
const autoScrollRestartDelay = 4000
const scrollSpeed = 0.5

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
  if (!videoData.value || videoData.value.length === 0) return
  const validIndex = Math.max(0, Math.min(index, videoData.value.length - 1))

  stopAutoSlide() // 停止连续滚动

  currentIndex.value = validIndex
  scrollToCard(validIndex) // 平滑滚动到选定卡片

  // 延迟后重启自动滚动
  setTimeout(() => {
    if (!isSliderHovered.value && videoData.value.length > 1) {
      startAutoSlide()
    }
  }, autoScrollRestartDelay)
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

// 处理滚动事件，当用户手动滚动时更新当前索引
const handleScroll = () => {
  if (!sliderRef.value || !cardRefs.value.length || isSliderHovered.value) return // 如果正在悬停，则不因自动滚动触发的scroll事件更新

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
  if (videoData.value && videoData.value.length > 0) {
    const initialIndex = videoData.value.length > 1 ? 1 : 0
    currentIndex.value = initialIndex
    nextTick(() => {
      // scrollToCard 会使卡片居中，对于连续滚动，初始位置设为0可能更合适
      // 或者，首次加载时仍居中到 initialIndex，然后连续滚动开始
      if (sliderRef.value && videoData.value.length <= 1) {
        // 如果只有一个或没有，不需要特殊滚动处理
        scrollToCard(currentIndex.value)
      } else if (sliderRef.value) {
        // 对于连续滚动，我们通常从头开始，但如果需要首次定位到某卡片，scrollToCard可以保留
        // 若希望从头连续滚动，则可以设置 sliderRef.value.scrollLeft = 0;
        // 这里保留首次居中，然后开始连续滚动
        scrollToCard(currentIndex.value)
      }
    })
  } else {
    currentIndex.value = 0
  }
}

// --- 自动滚动逻辑 (连续平滑) ---
const startAutoSlide = () => {
  stopAutoSlide() // 先停止任何已存在的动画
  if (!sliderRef.value || !videoData.value || videoData.value.length <= 1) return
  if (sliderRef.value.scrollWidth <= sliderRef.value.clientWidth) return // 内容不足以滚动

  const animateScroll = () => {
    if (!sliderRef.value) {
      stopAutoSlide()
      return
    }
    if (isSliderHovered.value) {
      animationFrameId.value = requestAnimationFrame(animateScroll) // 保持监听，但不滚动
      return
    }

    sliderRef.value.scrollLeft += scrollSpeed

    if (
      sliderRef.value.scrollLeft >=
      sliderRef.value.scrollWidth - sliderRef.value.clientWidth - 1
    ) {
      // -1 to avoid potential floating point issues making it stick
      // 无缝循环处理：可以考虑复制元素或直接跳回。为简单起见，先跳回。
      // 为了更平滑的循环，通常需要复制列表项。这里简单重置。
      // 或者滚动回一个稍微靠前的位置，然后让它自然结束再跳
      sliderRef.value.scrollLeft = 0
    }
    animationFrameId.value = requestAnimationFrame(animateScroll)
  }
  animationFrameId.value = requestAnimationFrame(animateScroll)
}

const stopAutoSlide = () => {
  if (animationFrameId.value) {
    cancelAnimationFrame(animationFrameId.value)
    animationFrameId.value = null
  }
}

const handleMouseEnter = () => {
  isSliderHovered.value = true
}

const handleMouseLeave = () => {
  isSliderHovered.value = false
}

const handleTouchStart = () => {
  isSliderHovered.value = true // 触摸时暂停滚动
}

const handleTouchEnd = () => {
  isSliderHovered.value = false // 触摸释放时恢复滚动
}

watch(
  videoData,
  newData => {
    if (newData && newData.length > 0) {
      setDefaultIndex()
      nextTick(() => {
        if (!isSliderHovered.value && newData.length > 1) {
          startAutoSlide()
        }
      })
    } else {
      stopAutoSlide()
      currentIndex.value = 0
    }
  },
  { immediate: true, deep: true }
)

onActivated(() => {
  setDefaultIndex()
  nextTick(() => {
    if (!isSliderHovered.value && videoData.value && videoData.value.length > 1) {
      startAutoSlide()
    }
  })
})

onDeactivated(() => {
  stopAutoSlide()
})

onMounted(() => {
  sliderRef.value?.addEventListener('scroll', handleScroll)
  sliderRef.value?.addEventListener('mouseenter', handleMouseEnter)
  sliderRef.value?.addEventListener('mouseleave', handleMouseLeave)
  sliderRef.value?.addEventListener('touchstart', handleTouchStart, { passive: true })
  sliderRef.value?.addEventListener('touchend', handleTouchEnd)
  // startAutoSlide is handled by watch and onActivated
})

onBeforeUnmount(() => {
  sliderRef.value?.removeEventListener('scroll', handleScroll)
  sliderRef.value?.removeEventListener('mouseenter', handleMouseEnter)
  sliderRef.value?.removeEventListener('mouseleave', handleMouseLeave)
  sliderRef.value?.removeEventListener('touchstart', handleTouchStart)
  sliderRef.value?.removeEventListener('touchend', handleTouchEnd)
  stopAutoSlide()
})
</script>

<style lang="scss" scoped>
.trader-testimonials {
  position: relative;
  margin-top: 80px;
  padding: 0 16px;
  overflow: hidden;
  margin-left: auto;
  margin-right: auto;

  // &::before {
  //   position: absolute;
  //   top: 0;
  //   left: -44px;
  //   z-index: -1;
  //   width: 419px;
  //   height: 289px;
  //   content: '';
  //   background-image: url('@/assets/images/home/home-background-traders@2x.png');
  //   background-size: 100% 100%;
  //   background-position: top center;
  //   background-repeat: no-repeat;
  // }

  .section-title {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 10px 0;
    color: #fff;
    font-family: $font-family-sf-ui-display;
    font-size: 30px;
    font-weight: 800;
    text-align: center;
    line-height: 32px;
    margin-bottom: 35px;
  }

  .testimonials-slider {
    position: relative;
    display: flex;
    align-items: center;

    // height: 190px;
    height: 200px;
    margin: 0 -16px;
    padding: 0 16px;
    overflow: auto hidden;
    gap: 12px;

    .testimonial-card {
      position: relative;
      flex: 0 0 200px;

      // width: 140px;
      // height: 170px;
      width: 200px;
      height: 200px;
      border-radius: 8px;
      overflow: hidden;
      scroll-snap-align: center;
      transition: all 0.3s ease;
      transform-origin: center;
      background: linear-gradient(0deg, #000 0%, rgb(0 0 0 / 0%) 88%, rgb(216 216 216 / 0%) 88%);

      &.active {
        // height: 190px;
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
          font-family: $font-family-sf-ui-display;
          font-size: 13px;
          font-weight: 600;
        }

        .payout {
          color: #fff;
          font-family: $font-family-sf-ui-display;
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
    margin-top: 30px;
    padding: 0 16px;
  }
}
</style>
