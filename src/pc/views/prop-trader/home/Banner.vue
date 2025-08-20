<template>
  <div class="home-banner">
    <div class="info-content">
      <div class="info-item">Join the Ranks of the Prop Trader, Never Trade Alone</div>
      <div class="info-item primary-info">Enjoy 80% Profits + Refundable Fees</div>
      <div class="desc-item">
        Join our challenge and access up to $200,000 in simulated funds with a low one-time fee.
        Become a V Prop Trader to gain 80% of your profits and we will get your fees refunded.
      </div>
      <div class="btn-con">
        <div id="home_start_challenge" class="btn-item primary" @click="handleStartChallenge">
          Start Challenge
        </div>
        <!-- <div class="btn-item">Download VEBSON</div> -->
      </div>
    </div>
  </div>
  <!-- FIRST_1000 专属活动模块（仅当接口返回该弹窗标识时显示） -->
  <div v-if="showFirst1000" class="first1000-banner">
    <div class="first1000-inner">
      <div class="hot">🔥 HOT DEAL !</div>

      <div class="left">
        <img class="left-img" :src="first1000Img" alt="first1000" />
        <div class="title">Free Funded Account For All</div>
      </div>
      <div class="divider" />
      <div class="right">
        <div class="price">
          <div class="amount">$ 1000</div>
          <div class="sub">2-Step Challenge</div>
        </div>
        <div class="btn" @click="handleFreeChallenge">Free Challenge</div>
      </div>
      <img class="logo-img" :src="logoImg" alt="logo" />
    </div>
  </div>
  <div class="scroll-con">
    <swiper
      class="swiper-con"
      :slides-per-view="3"
      :space-between="3"
      :autoplay="{
        delay: 0,
        disableOnInteraction: false, // 不设置只会轮播一次
        pauseOnMouseEnter: true // 鼠标移入暂停
      }"
      :speed="6000"
      :loop="true"
      :modules="[Autoplay]"
    >
      <swiper-slide v-for="(item, index) in list" :key="item.info + index">
        <div class="info-li" v-html="item.info"></div>
      </swiper-slide>
    </swiper>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { POPUP_NAMES } from '@/constants/enums'
import { useHomeNewStore } from '@/stores/home-new'
import { trackType6 } from '@/server/api/save-event-tracking-log'
// Import Swiper Vue.js components
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay } from 'swiper/modules'
// Import Swiper styles
import 'swiper/css'

const { t } = useI18n()

const router = useRouter()
const homeNewStore = useHomeNewStore()

// 默认为 false，不依赖缓存值
const showFirst1000 = ref(false)

onMounted(async () => {
  try {
    // 强制调用接口获取最新数据，不使用缓存
    const data = await homeNewStore.refreshHomeData()
    // 根据接口返回的数据来设置显示状态
    showFirst1000.value = data?.popUps?.includes(POPUP_NAMES.FIRST_1000) || false
  } catch (error) {
    console.error('Failed to fetch home data:', error)
    showFirst1000.value = false
  }
})

import first1000Img from '@/assets/images/prop-trader/prop-trader-banner-first1000.png'
import logoImg from '@/assets/images/prop-trader/prop-trader-banner-logo.png'

const list = [
  {
    info: `<h3><span>${t('PC.PROP_TRADER.HOME.BANNER.li1')}/span> <br> $200,000</h3><p>${t('PC.PROP_TRADER.HOME.BANNER.li1-1')}</p>`
  },
  {
    info: `<h3><span>${t('PC.PROP_TRADER.HOME.BANNER.li2')}</span> <br> $9.99</h3><p>${t('PC.PROP_TRADER.HOME.BANNER.li2-1')}</p>`
  },
  {
    info: `<h3><span>${t('PC.PROP_TRADER.HOME.BANNER.li3')}</span> <br> 5-10%</h3><p>${t('PC.PROP_TRADER.HOME.BANNER.li3-1')}</p>`
  },
  {
    info: `<h3><span></span><br>${t('PC.PROP_TRADER.HOME.BANNER.li4')}</h3><p>${t('PC.PROP_TRADER.HOME.BANNER.li4-1')}</p>`
  },
  {
    info: `<h3><span>${t('PC.PROP_TRADER.HOME.BANNER.li1')}/span> <br> $200,000</h3><p>${t('PC.PROP_TRADER.HOME.BANNER.li1-1')}</p>`
  },
  {
    info: `<h3><span>${t('PC.PROP_TRADER.HOME.BANNER.li2')}</span> <br> $9.99</h3><p>${t('PC.PROP_TRADER.HOME.BANNER.li2-1')}</p>`
  },
  {
    info: `<h3><span>${t('PC.PROP_TRADER.HOME.BANNER.li3')}</span> <br> 5-10%</h3><p>${t('PC.PROP_TRADER.HOME.BANNER.li3-1')}</p>`
  },
  {
    info: `<h3><span></span><br>${t('PC.PROP_TRADER.HOME.BANNER.li4')}</h3><p>${t('PC.PROP_TRADER.HOME.BANNER.li4-1')}</p>`
  },
  {
    info: `<h3><span>${t('PC.PROP_TRADER.HOME.BANNER.li1')}/span> <br> $200,000</h3><p>${t('PC.PROP_TRADER.HOME.BANNER.li1-1')}</p>`
  },
  {
    info: `<h3><span>${t('PC.PROP_TRADER.HOME.BANNER.li2')}</span> <br> $9.99</h3><p>${t('PC.PROP_TRADER.HOME.BANNER.li2-1')}</p>`
  },
  {
    info: `<h3><span>${t('PC.PROP_TRADER.HOME.BANNER.li3')}</span> <br> 5-10%</h3><p>${t('PC.PROP_TRADER.HOME.BANNER.li3-1')}</p>`
  },
  {
    info: `<h3><span></span><br>${t('PC.PROP_TRADER.HOME.BANNER.li4')}</h3><p>${t('PC.PROP_TRADER.HOME.BANNER.li4-1')}</p>`
  }
]

const handleStartChallenge = () => {
  // 添加用户中心>Home顶部>start challenge埋点
  trackType6._trackHomeStart()

  router.push({ name: ROUTES.PC.ADD_CHALLENGE })
}

const handleFreeChallenge = () => {
  // 添加用户中心>Home>free challenge埋点
  trackType6._trackFreeChallenge()

  router.push({
    name: ROUTES.PC.ADD_CHALLENGE,
    query: { type: POPUP_NAMES.FIRST_1000, balance: 1000 }
  })
}
</script>

<style lang="scss" scoped>
$scroll-height: 175px;

.home-banner {
  position: relative;
  width: 100%;
  height: 45.5em;
  font-family: $font-family-sf-ui-display;
  font-size: 0.46vw;
  background-image: url('@/pc/assets/images/home/banner.png');
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  background-color: #05064c;
  margin-bottom: 40px;

  .info-content {
    padding: 7.24em 10.9em 0;
    color: #fff;

    .info-item {
      font-size: 3.6em;
      line-height: 0.8;
      font-weight: 500;
    }

    .primary-info {
      margin: 1em 0 0.8em;
      color: $primary-color-home;
      line-height: 0.52;
    }

    .desc-item {
      width: 30.5em;
      font-size: 2.4em;
      line-height: 1.3;
      margin-bottom: 2.5em;
      opacity: 0.7;
    }

    .btn-con {
      display: flex;
      align-items: center;
      gap: 1.6em;

      .btn-item {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 10.92em;
        height: 3em;
        color: #000;
        font-size: 2.4em;
        font-weight: bold;

        // border-radius: 22.75em;
        border-radius: 10px;
        cursor: pointer;
        background-color: #fff;

        &:hover {
          opacity: 0.8;
        }

        &.primary {
          background-color: $primary-color-home;
          color: #fff;
        }
      }
    }
  }
}

.first1000-banner {
  width: 100%;
  margin: 0 auto 16px;
  font-family: Poppins;

  * {
    font-family: Poppins;
  }

  .first1000-inner {
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    height: 190px;
    overflow: hidden;
    border-radius: 18px;
    border: 1px solid rgb(59 118 236 / 50%);
    background: #0e1117;

    &::before {
      content: '';
      position: absolute;
      top: -123px;
      left: -71px;
      width: 241.558px;
      height: 241.558px;
      flex-shrink: 0;
      background: #578fff;
      filter: blur(119px);
    }

    // 响应式断点 - 中等屏幕
    @media (width <= 1600px) {
      height: 160px;
      padding: 12px 20px;
    }

    // 响应式断点 - 小屏幕
    @media (width <= 1500px) {
      flex-direction: column;
      justify-content: center;
      gap: 12px;
      height: auto;
      min-height: 140px;
      padding: 16px 12px;
    }

    // 响应式断点 - 更小屏幕
    @media (width <= 992px) {
      height: auto;
      min-height: 120px;
      padding: 16px 12px;
    }

    // 超小屏幕
    @media (width <= 768px) {
      flex-wrap: wrap;
      height: auto;
      min-height: 100px;
      padding: 12px 8px;
    }

    .hot {
      position: absolute;
      top: 0;
      right: 0;
      z-index: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 106px;
      height: 26px;
      padding: 4px 24px 4px 20px;
      background: linear-gradient(109deg, #3b76ec 3.11%, #212386 102.94%);
      color: #fff;
      font-size: 12px;
      font-weight: 600;
      text-align: center;
      white-space: nowrap;
      box-shadow: 0 4px 12px rgb(79 124 255 / 40%);
      gap: 1px;
      flex-shrink: 0;
      border-radius: 0 12px;
      font-style: normal;
      line-height: normal;
      text-transform: uppercase;

      @media (width <= 768px) {
        width: 90px;
        height: 22px;
        padding: 2px 16px 2px 12px;
        font-size: 10px;
      }
    }
  }

  .logo-img {
    position: absolute;
    right: -96px;
    bottom: -53px;
    z-index: 0;
    width: 274px;
    height: 221px;
    pointer-events: none;
  }

  .left {
    z-index: 1;
    display: flex;
    align-items: center;
    flex: 1;
    gap: 16px;

    @media (width <= 1500px) {
      flex-direction: column;
      gap: 8px;
      width: 100%;
      text-align: center;
    }

    @media (width <= 992px) {
      gap: 6px;
    }

    @media (width <= 768px) {
      flex-flow: row wrap;
      justify-content: center;
      gap: 12px;
      text-align: left;
    }

    .left-img {
      height: 190px;
      object-fit: contain;

      @media (width <= 1600px) {
        height: 160px;
      }

      @media (width <= 1500px) {
        height: 80px;
      }

      @media (width <= 992px) {
        height: 60px;
      }

      @media (width <= 768px) {
        height: 50px;
        flex-shrink: 0;
      }
    }

    .title {
      color: #fff;
      font-size: 32px;
      font-weight: 700;
      white-space: nowrap;
      font-style: normal;
      line-height: normal;

      @media (width <= 1600px) {
        font-size: 28px;
      }

      @media (width <= 1500px) {
        font-size: 24px;
        white-space: normal;
        text-align: center;
      }

      @media (width <= 992px) {
        font-size: 20px;
      }

      @media (width <= 768px) {
        max-width: 250px;
        font-size: 18px;
        white-space: normal;
        text-align: center;
        word-break: break-word;
      }
    }
  }

  .divider {
    width: 1px;
    height: 154px;
    margin: 0 65px;
    background: #4c5464;

    @media (width <= 1500px) {
      width: 100%;
      height: 1px;
      margin: 8px 0;
    }

    @media (width <= 992px) {
      display: none;
    }

    @media (width <= 768px) {
      display: none;
    }
  }

  .right {
    position: relative;
    z-index: 1;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex: 1;
    height: 100%;
    color: #fff;

    @media (width <= 1600px) {
      padding-right: 180px;
    }

    @media (width <= 1500px) {
      flex-direction: row;
      justify-content: center;
      gap: 20px;
      padding-right: 0;
      width: 100%;
    }

    @media (width <= 992px) {
      gap: 16px;
      padding-right: 0;
    }

    @media (width <= 768px) {
      flex-direction: column;
      gap: 12px;
      align-items: center;
      padding-right: 0;
    }

    .price {
      display: flex;
      flex-direction: column;
      justify-content: center;
      margin-left: 24px;

      @media (width <= 1500px) {
        margin-left: 0;
        text-align: center;
      }

      @media (width <= 768px) {
        margin-left: 0;
        text-align: center;
        order: 1;
      }
    }

    .amount {
      color: #fff;
      font-size: 32px;
      font-weight: 700;
      font-style: normal;
      line-height: normal;

      @media (width <= 1600px) {
        font-size: 32px;
      }

      @media (width <= 1500px) {
        font-size: 28px;
      }

      @media (width <= 992px) {
        font-size: 24px;
      }

      @media (width <= 768px) {
        font-size: 22px;
        margin-bottom: 4px;
      }
    }

    .sub {
      color: $primary-light-blue;
      font-size: 14px;
      font-weight: 500;
      white-space: nowrap;
      font-style: normal;
      line-height: normal;

      @media (width <= 1500px) {
        font-size: 14px;
      }

      @media (width <= 992px) {
        font-size: 12px;
      }

      @media (width <= 768px) {
        font-size: 12px;
        white-space: normal;
      }
    }

    .btn {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 186px;
      padding: 10px 40px;
      background: #3b76ec;
      color: #fff;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      box-shadow: 0 6px 18px rgb(59 116 255 / 35%);
      margin-right: 24px;
      gap: 10px;
      border-radius: 10px;

      &:hover {
        opacity: 0.8;
      }

      @media (width <= 1500px) {
        width: auto;
        min-width: 140px;
        margin-right: 0;
        padding: 10px 20px;
        font-size: 14px;
      }

      @media (width <= 992px) {
        padding: 8px 16px;
        font-size: 12px;
        min-width: 120px;
      }

      @media (width <= 768px) {
        width: auto;
        min-width: 140px;
        margin-right: 0;
        padding: 8px 16px;
        font-size: 14px;
        order: 2;
      }
    }
  }
}

.scroll-con {
  width: 100%;
  max-width: 100%;
  height: $scroll-height;
  border-radius: 0.8em;
  background-color: $bg-dark-12;
  margin: 0 auto;

  .swiper-con {
    height: 100%;
    font-size: 16px;
    line-height: 1.5;

    :deep(.swiper-wrapper) {
      transition-timing-function: linear !important;
    }

    :deep(.info-li) {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      height: 100%;
      padding: 0 12px;
      text-align: center;
      min-width: 100%;

      h3 {
        color: $primary-color-home;
        font-size: 26px;
        font-weight: 600;
        line-height: 33px;
        margin-bottom: 10px;

        span {
          font-size: 16px;
          font-weight: 400;
        }
      }

      &::after {
        position: absolute;
        top: 50%;
        right: 0;
        display: block;
        width: 1px;
        height: 64px;
        background: #c6c6c6;
        content: '';
        transform: translateY(-50%);
      }
    }
  }
}
</style>
