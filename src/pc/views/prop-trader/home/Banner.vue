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
        <div class="btn-item primary" @click="handleStartChallenge">Start Challenge</div>
        <!-- <div class="btn-item">Download VEBSON</div> -->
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
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
// Import Swiper Vue.js components
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay } from 'swiper/modules'
// Import Swiper styles
import 'swiper/css'

const { t } = useI18n()

const router = useRouter()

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
  router.push({ name: ROUTES.PC.ADD_CHALLENGE })
}
</script>

<style lang="scss" scoped>
$scroll-height: 175px;
$margin-bottom: 87.5px;

.home-banner {
  position: relative;
  width: 100%;
  height: 80em;
  font-family: $font-family-sf-ui-display;
  font-size: 0.46vw;
  background-image: url('@/pc/assets/images/home/banner.png');
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  background-color: #05064c;
  margin-bottom: $margin-bottom;

  .info-content {
    padding: 15em 10.9em 0;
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
        border-radius: 22.75em;
        cursor: pointer;
        background-color: #fff;

        &.primary {
          background-color: $primary-color-home;
          color: #fff;
        }
      }
    }
  }

  .scroll-con {
    position: absolute;
    bottom: 0;
    left: 50%;
    width: 1150px;
    max-width: 100%;
    height: $scroll-height;
    border-radius: 0.8em;
    background-color: $bg-dark-12;
    transform: translateX(-50%) translateY(50%);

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
}
</style>
