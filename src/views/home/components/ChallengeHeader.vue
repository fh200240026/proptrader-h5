<template>
  <div class="challenge-header">
    <div class="banner-bg">
      <van-swipe
        ref="bgSwipe"
        class="bg-swipe"
        :autoplay="autoplay"
        @change="onBgChange"
        :show-indicators="false"
        :loop="true"
        :touchable="false"
        :duration="BANNER_CONFIG.SWIPE_DURATION"
      >
        <van-swipe-item v-for="(banner, i) in banners" :key="i">
          <div class="bg-item" :style="{ backgroundImage: `url(${banner.bgImage})` }" />
        </van-swipe-item>
      </van-swipe>
    </div>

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
      <van-swipe-item v-for="(banner, index) in banners" :key="index">
        <div class="banner-content">
          <div class="title-wrap">
            <h1>
              {{ banner.title }}<span class="highlight">{{ banner.highlight }}</span>
            </h1>
          </div>

          <div class="info-card">
            <h3>{{ banner.cardTitle }}</h3>
            <p>{{ banner.cardDesc }}</p>
          </div>
        </div>
      </van-swipe-item>
    </van-swipe>

    <div class="btn-wrap">
      <van-button type="primary" class="start-btn"> Start Challenge </van-button>
    </div>

    <div class="indicators">
      <div
        v-for="i in banners.length"
        :key="i"
        class="indicator"
        :class="{ active: current === i - 1 }"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { BANNER_CONFIG } from '@/config'

const current = ref(0)
const autoplay = ref(BANNER_CONFIG.AUTO_PLAY_DURATION)
const bgSwipe = ref(null)
const contentSwipe = ref(null)

const onTouchStart = () => {
  autoplay.value = 0
}

const onTouchEnd = () => {
  autoplay.value = BANNER_CONFIG.AUTO_PLAY_DURATION
}

const onChange = index => {
  current.value = index
  bgSwipe.value?.swipeTo(index)
}

const onBgChange = index => {
  current.value = index
  contentSwipe.value?.swipeTo(index)
}

const banners = [
  {
    title: 'Join the Ranks of the Prop Trader,',
    subtitle: 'Never Trade Alone',
    highlight: 'Never Trade Alone',
    cardTitle: 'Enjoy 80% Profits + Refundable Fees',
    cardDesc:
      'Join our challenge and access up to $200,000 in simulated funds with a low one-time fee. Become a Vebson Prop Challenger to gain 80% of your profits and we will get your fees refunded.',
    bgImage: 'https://picsum.photos/id/1/1080/1920'
  },
  {
    title: 'Start Your Trading Journey',
    subtitle: 'Trade with',
    highlight: 'Confidence',
    cardTitle: 'Professional Trading Environment',
    cardDesc:
      'Access advanced trading tools and real-time market data. Trade in a professional environment with institutional-grade platforms.',
    bgImage: 'https://picsum.photos/id/20/1080/1920'
  },
  {
    title: 'Grow Your Trading Career',
    subtitle: 'Scale Up to',
    highlight: '$200,000',
    cardTitle: 'Multiple Account Sizes',
    cardDesc:
      'Start small and scale up your account size as you prove your trading consistency. Choose the account size that fits your trading style.',
    bgImage: 'https://picsum.photos/id/28/1080/1920'
  },
  {
    title: 'Risk-Free Trading Challenge',
    subtitle: 'Start from',
    highlight: '$48',
    cardTitle: 'Refundable Entry Fee',
    cardDesc:
      'Begin your journey with a minimal investment. Your entry fee is fully refundable upon your first profit split as a funded trader.',
    bgImage: 'https://picsum.photos/id/42/1080/1920'
  },
  {
    title: 'Join Our Trading Community',
    subtitle: 'Learn and',
    highlight: 'Grow',
    cardTitle: 'Supportive Community',
    cardDesc:
      "Connect with fellow traders, share strategies, and learn from experienced mentors. You're never alone in your trading journey.",
    bgImage: 'https://picsum.photos/id/65/1080/1920'
  }
]
</script>

<style lang="scss" scoped>
.challenge-header {
  position: relative;
  height: 655px;
  color: #fff;
  padding: 30px 0;
  border-radius: 0 0 44px 44px;
  overflow: hidden;

  .banner-bg {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    z-index: 0;

    &::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgb(0 0 0 / 30%) 50%, rgb(3 36 42 / 100%) 100%);
      z-index: 1;
      border-radius: inherit;
    }

    .bg-swipe {
      height: 100%;
      border-radius: inherit;

      :deep(.van-swipe__track) {
        border-radius: inherit;
        height: 100%;
      }

      :deep(.van-swipe-item) {
        height: 100%;
      }

      .bg-item {
        width: 100%;
        height: 100%;
        background-size: cover;
        background-position: center;
        border-radius: inherit;
      }
    }
  }

  .banner-swipe {
    position: relative;
    z-index: 2;

    .banner-content {
      width: 100%;
      display: flex;
      flex-direction: column;
      padding: 0 25px;
    }
  }

  .btn-wrap {
    position: relative;
    z-index: 2;
    display: flex;
    justify-content: center;
    margin-top: 25px;
  }

  .indicators {
    position: relative;
    z-index: 2;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 20px;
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

  .title-wrap {
    width: 100%;
    max-height: 152px;
    margin: 0 0 20px;

    h1 {
      font-size: 34px;
      font-weight: 900;
      margin: 0;
      line-height: 1.2;
      white-space: normal;
      word-break: break-word;
    }

    .highlight {
      color: #ff6b35;
      margin-left: 8px;
      display: inline;
    }
  }

  .info-card {
    width: 325px;
    height: 172px;

    // background: rgb(255 255 255 / 5%);
    border-radius: 12px;

    // padding: 20px 0;

    h3 {
      margin: 0 0 10px;
      height: 52px;
      font-weight: bold;
      font-size: 20px;
      color: #fff;
      line-height: 26px;
      text-align: left;
      white-space: normal;
      word-break: normal;
    }

    p {
      margin: 0;
      height: 110px;
      font-size: 16px;
      color: #fff;
      line-height: 22px;
      text-align: left;
      font-style: normal;
      white-space: normal;
      word-break: normal;
    }
  }

  .start-btn {
    width: 200px;
    height: 44px;
    font-size: 18px;
    background: #ff6b35;
    border: none;
    border-radius: 22px;
  }
}
</style>
