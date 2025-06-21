<template>
  <div class="trading-main">
    <HeaderItem />
    <div class="scroll-wrapper" ref="keepScrollWrapper">
      <div class="scroll-content">
        <div class="banner-con">
          <div class="banner-bac"></div>
          <div class="banner-title">{{ t('TRADING.BANNER.TITLE') }}</div>
          <div class="banner-desc">{{ t('TRADING.BANNER.DESC') }}</div>
        </div>
        <div class="trading-content">
          <Mt5 />
          <Empower />
        </div>
        <FooterItem />
      </div>
    </div>
  </div>
</template>

<script setup name="TradingMain">
import { useI18n } from 'vue-i18n'
import { useKeepScroll } from '@/composables/useKeepScroll'
import HeaderItem from '@/pc/components/common/Header.vue'
import FooterItem from '@/pc/components/common/Footer.vue'
import Mt5 from './Mt5.vue'
import Empower from './Empower.vue'

const { t } = useI18n()

defineOptions({
  name: 'TradingMain'
})

const { keepScrollWrapper } = useKeepScroll()
</script>

<style lang="scss" scoped>
.trading-main {
  height: 100%;
  position: relative;

  .scroll-wrapper {
    position: absolute;
    z-index: 1;
    inset: 0;
    overflow: hidden auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: none;
    scroll-behavior: auto;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  .scroll-content {
    min-height: 100%;
    overscroll-behavior: none;
    position: relative;
    z-index: 1;
    font-family: $font-family-sf-ui-display;
    color: #fff;
    .banner-con {
      background-color: #003640;
      height: 820px;
      text-align: center;
      padding-top: 316px;
      position: relative;
      .banner-bac {
        width: 100%;
        height: 100%;
        background-image: url(@/assets/images/pc/trading/banner.png);
        background-size: cover;
        position: absolute;
        top: 0;
        left: 0;
        z-index: 1;
        opacity: 0.25;
      }
      .banner-title {
        font-size: 100px;
        font-weight: 800;
        line-height: 132px;
        margin-bottom: 56px;
        position: relative;
        z-index: 2;
      }
      .banner-desc {
        font-size: 24px;
        font-weight: 500;
        line-height: 36px;
        position: relative;
        z-index: 2;
      }
    }
    .trading-content {
      background: linear-gradient(180deg, #003640 22%, #074854 59%, #003640 100%);
      padding: 120px 229px 114px;
    }
  }
}
</style>
