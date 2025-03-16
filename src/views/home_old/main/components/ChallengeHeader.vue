<template>
  <div class="challenge-header">
    <van-swipe
      ref="contentSwipe"
      class="banner-swipe"
      :autoplay="autoplay"
      @change="onChange"
      @touchstart="onTouchStart"
      @touchend="onTouchEnd"
      :show-indicators="false"
      :loop="true"
      :touchable="true"
      :duration="BANNER_CONFIG.SWIPE_DURATION"
    >
      <van-swipe-item v-for="(banner, index) in banners" :key="index" @click="handleBannerClick">
        <div class="banner-item" :style="{ backgroundImage: `url(${banner.bgImage})` }">
          <div v-if="banner.title" class="banner-content">
            <div class="title-wrap">
              <h1>
                {{ banner.title }}<span class="highlight">{{ banner.highlight }}</span>
              </h1>
            </div>

            <div class="subtitle-wrap">
              <h3>{{ banner.cardTitle }}</h3>
            </div>

            <div class="info-card">
              <!-- <h3>{{ banner.cardTitle }}</h3> -->
              <p>{{ banner.cardDesc }}</p>
            </div>
          </div>
        </div>
      </van-swipe-item>
    </van-swipe>

    <div class="controls-wrapper">
      <div class="btn-wrap">
        <van-button
          type="primary"
          class="start-btn"
          :loading="startChallengeLoading"
          :disabled="startChallengeLoading"
          @click="handleBannerClick"
        >
          {{ t('BUTTONS.START_CHALLENGE_HEADER') }}
        </van-button>
      </div>

      <!-- <div class="indicators">
        <div
          v-for="i in banners.length"
          :key="i"
          class="indicator"
          :class="{ active: current === i - 1 }"
        />
      </div> -->
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { BANNER_CONFIG } from '@/config'
import { ROUTES } from '@/constants/routes'
import { useHomeNewStore } from '@/stores/home-new'
import { asyncWindowOpen } from '@/utils/window-utils'
import defaultBannerBg from '@/assets/images/pic_banner_bg_short.png'

const { t } = useI18n()
const router = useRouter()
const homeStore = useHomeNewStore()
const current = ref(0)
const autoplay = ref(BANNER_CONFIG.AUTO_PLAY_DURATION)
const contentSwipe = ref(null)
const startChallengeLoading = ref(false)

const onTouchStart = () => {
  autoplay.value = 0
}

const onTouchEnd = () => {
  autoplay.value = BANNER_CONFIG.AUTO_PLAY_DURATION
}

const onChange = index => {
  current.value = index
}

// 处理 banner 点击
const handleBannerClick = async banner => {
  console.log('banner: ', banner)
  if (!banner.url) return
  try {
    if (banner.jumpType === 0) {
      // 内部路由跳转
      await router.push({ name: banner.url })
    } else if (banner.jumpType === 1) {
      // 外部链接，使用 asyncWindowOpen 打开
      await asyncWindowOpen(banner.url)
    }
  } catch (error) {
    console.error('Banner click error:', error)
  }
}

// 默认的banner数据，用作备用
const mockBanners = [
  {
    title: 'Join the Ranks of the Prop Trader,',
    subtitle: 'Never Trade Alone',
    highlight: 'Never Trade Alone',
    cardTitle: 'Enjoy 80% Profits + Refundable Fees',
    cardDesc:
      'Join our challenge and access up to $200,000 in simulated funds with a low one-time fee. Become a Prop Trader Challenger to gain 80% of your profits and we will get your fees refunded.',
    bgImage: new URL('@/assets/images/ad-banner.webp', import.meta.url).href
  }
  // {
  //   title: 'Start Your Trading Journey',
  //   subtitle: 'Trade with',
  //   highlight: 'Confidence',
  //   cardTitle: 'Professional Trading Environment',
  //   cardDesc:
  //     'Access advanced trading tools and real-time market data. Trade in a professional environment with institutional-grade platforms.',
  //   bgImage: 'https://picsum.photos/id/20/1080/1920'
  // },
  // {
  //   title: 'Grow Your Trading Career',
  //   subtitle: 'Scale Up to',
  //   highlight: '$200,000',
  //   cardTitle: 'Multiple Account Sizes',
  //   cardDesc:
  //     'Start small and scale up your account size as you prove your trading consistency. Choose the account size that fits your trading style.',
  //   bgImage: 'https://picsum.photos/id/28/1080/1920'
  // },
  // {
  //   title: 'Risk-Free Trading Challenge',
  //   subtitle: 'Start from',
  //   highlight: '$48',
  //   cardTitle: 'Refundable Entry Fee',
  //   cardDesc:
  //     'Begin your journey with a minimal investment. Your entry fee is fully refundable upon your first profit split as a funded trader.',
  //   bgImage: 'https://picsum.photos/id/42/1080/1920'
  // },
  // {
  //   title: 'Join Our Trading Community',
  //   subtitle: 'Learn and',
  //   highlight: 'Grow',
  //   cardTitle: 'Supportive Community',
  //   cardDesc:
  //     "Connect with fellow traders, share strategies, and learn from experienced mentors. You're never alone in your trading journey.",
  //   bgImage: 'https://picsum.photos/id/65/1080/1920'
  // }
]

const defaultBanners = [
  {
    title: 'Join the Ranks of the Prop Trader,',
    subtitle: 'Never Trade Alone',
    highlight: 'Never Trade Alone',
    cardTitle: 'Enjoy 80% Profits + Refundable Fees',
    cardDesc:
      'Join our challenge and access up to $200,000 in simulated funds with a low one-time fee. Become a Prop Trader Challenger to gain 80% of your profits and we will get your fees refunded.',
    bgImage: new URL('@/assets/images/ad-banner.webp', import.meta.url).href
  }
]

// 使用 homeStore 中的 banners 数据，如果为空则使用默认数据

const banners = computed(() => {
  const result =
    homeStore.homeData.banners.length > 0
      ? homeStore.homeData.banners.map(banner => ({
          bgImage: banner.picUrl || defaultBanners[0].bgImage,
          jumpType: banner.jumpType,
          url: banner.url
        }))
      : defaultBanners
  console.log('result: ', result)
  return result
})

// const banners = mockBanners
</script>

<style lang="scss" scoped>
.challenge-header {
  position: relative;
  z-index: 1;

  // height: 655px;
  // height: 420px;
  height: 300px;
  color: #fff;
  border-radius: 0 0 33px 33px;
  overflow: hidden;

  .banner-swipe {
    position: relative;
    height: 100%;

    :deep(.van-swipe__track) {
      height: 100%;
    }

    :deep(.van-swipe-item) {
      height: 100%;
    }
  }

  .banner-item {
    position: relative;
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center;

    &::after {
      position: absolute;
      z-index: 0;
      background: linear-gradient(180deg, rgb(0 0 0 / 30%) 0%, rgb(3 36 42 / 80%) 100%);
      content: '';
      inset: 0;
    }
  }

  .banner-content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 100%;
    height: 100%;
    padding: 8% 25px 10%;
    gap: 12px;

    .title-wrap {
      flex: 2;
      width: 100%;
      margin: 0;
      max-height: 40%;

      h1 {
        margin: 0;
        color: #fff;
        font-family: $font-family-black;
        font-size: 26px;
        line-height: 1.2;
        white-space: normal;
        word-break: break-word;
      }

      .highlight {
        display: inline;
        color: $primary-color;
        font-family: $font-family-black;
        margin-left: 4px;
      }
    }

    .subtitle-wrap {
      flex: 1;

      h3 {
        margin: 0 0 4px;
        color: #fff;
        font-family: $font-family-bold;
        font-size: 16px;
        line-height: 1.2;
        text-align: left;
        white-space: normal;
        word-break: normal;
      }
    }

    .info-card {
      flex: 3;
      width: 100%;
      max-height: 50%;

      p {
        color: rgb(255 255 255 / 90%);
        font-size: 12px;
        line-height: 1.3;
        text-align: left;
        white-space: normal;
        word-break: normal;
      }
    }
  }

  .controls-wrapper {
    position: absolute;

    // top: 457px;
    // top: 487px;
    // top: 350px;
    top: 320px;
    right: 0;
    left: 0;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    gap: 20px;
    padding-bottom: 40px;
    pointer-events: none;

    > * {
      pointer-events: auto;
    }
  }

  .btn-wrap {
    display: flex;
    justify-content: center;
  }

  .indicators {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;

    .indicator {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #8f959e;
      transition: all 0.3s;

      &.active {
        width: 24px;
        border-radius: 4px;
        background: #fff;
      }
    }
  }

  .start-btn {
    width: 200px;
    height: 44px;
    background: $primary-color;
    font-family: $font-family-semibold;
    font-size: 18px;
    border: none;
    border-radius: 22px;
  }
}
</style>
