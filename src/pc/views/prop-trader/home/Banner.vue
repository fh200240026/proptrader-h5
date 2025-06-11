<template>
  <div class="home-banner">
    <div class="info-content">
      <div class="info-item">Join the Ranks of the Prop Trader, Never Trade Alone</div>
      <div class="info-item primary-info">Enjoy 80% Profits + Refundable Fees</div>
      <div class="desc-item">
        Join our challenge and access up to $200,000 in simulated funds with a low one-time fee.
        Become a Vebson Prop Trader to gain 80% of your profits and we will get your fees refunded.
      </div>
      <div class="btn-con">
        <div class="btn-item primary">Start Challenge</div>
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
        :speed="3000"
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
// Import Swiper Vue.js components
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay } from 'swiper/modules'
// Import Swiper styles
import 'swiper/css'

const { t } = useI18n()

const list = [
  {
    info: `<h3><span>${t('PC.PROP_TRADER.HOME.BANNER.li1')}/span> <br> $200,000</h3><p>${t('PC.PROP_TRADER.HOME.BANNER.li1-1')}</p>`
  },
  {
    info: `<h3><span>${t('PC.PROP_TRADER.HOME.BANNER.li2')}</span> <br> $48</h3><p>${t('PC.PROP_TRADER.HOME.BANNER.li2-1')}</p>`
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
    info: `<h3><span>${t('PC.PROP_TRADER.HOME.BANNER.li2')}</span> <br> $48</h3><p>${t('PC.PROP_TRADER.HOME.BANNER.li2-1')}</p>`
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
    info: `<h3><span>${t('PC.PROP_TRADER.HOME.BANNER.li2')}</span> <br> $48</h3><p>${t('PC.PROP_TRADER.HOME.BANNER.li2-1')}</p>`
  },
  {
    info: `<h3><span>${t('PC.PROP_TRADER.HOME.BANNER.li3')}</span> <br> 5-10%</h3><p>${t('PC.PROP_TRADER.HOME.BANNER.li3-1')}</p>`
  },
  {
    info: `<h3><span></span><br>${t('PC.PROP_TRADER.HOME.BANNER.li4')}</h3><p>${t('PC.PROP_TRADER.HOME.BANNER.li4-1')}</p>`
  }
]
</script>

<style lang="scss" scoped>
$scroll-height: 175px;
$margin-bottom: 87.5px;
.home-banner {
  font-size: 0.46vw;
  width: 100%;
  height: 80em;
  background-image: url('@/assets/images/pc/prop-trader/home-banner.png');
  background-size: cover;
  background-repeat: no-repeat;
  background-color: #05064c;
  font-family: $font-family-sf-ui-display;
  position: relative;
  margin-bottom: $margin-bottom;
  .info-content {
    padding: 9.6em 10.9em;
    color: #fff;
    .info-item {
      font-size: 3.6em;
      line-height: 0.8;
      font-weight: 500;
    }
    .primary-info {
      line-height: 0.52;
      color: $primary-color;
      margin: 1em 0 0.8em;
    }
    .desc-item {
      font-size: 2.4em;
      width: 30.5em;
      line-height: 1.3;
      margin-bottom: 2.5em;
      opacity: 0.7;
    }
    .btn-con {
      display: flex;
      align-items: center;
      gap: 1.6em;
      .btn-item {
        width: 10.92em;
        height: 3em;
        font-size: 2.4em;
        font-weight: bold;
        border-radius: 22.75em;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        background-color: #fff;
        color: #000;
        &.primary {
          background-color: $primary-color;
          color: #fff;
        }
      }
    }
  }
  .scroll-con {
    height: $scroll-height;
    border-radius: 0.8em;
    background-color: #fff;
    position: absolute;
    bottom: 0;
    left: 6em;
    right: 6em;
    transform: translateY(50%);
    .swiper-con {
      font-size: 16px;
      line-height: 1.5;
      height: 100%;
      :deep(.swiper-wrapper) {
        transition-timing-function: linear !important;
      }
      :deep(.info-li) {
        min-width: 100%;
        height: 100%;
        padding: 0 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        text-align: center;
        position: relative;
        h3 {
          font-size: 26px;
          font-weight: 600;
          line-height: 33px;
          color: #e35728;
          margin-bottom: 10px;
          span {
            font-size: 16px;
            font-weight: 400;
          }
        }
        &::after {
          content: '';
          display: block;
          width: 1px;
          height: 64px;
          background: #c6c6c6;
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          right: 0;
        }
      }
    }
  }
}
</style>
