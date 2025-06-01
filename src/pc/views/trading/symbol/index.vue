<template>
  <div class="symbol-main">
    <HeaderItem />
    <div class="scroll-wrapper" ref="keepScrollWrapper">
      <div class="scroll-content">
        <div class="banner">
          <div class="title">{{ $t('SYMBOL.BANNER.TITLE') }}</div>
          <div class="desc">{{ $t('SYMBOL.BANNER.DESC') }}</div>
        </div>
        <div class="symbol-content">
          <Symbols />
          <TradingItem />
        </div>
        <FooterItem />
      </div>
    </div>
  </div>
</template>

<script setup name="FAQMain">
import { useI18n } from 'vue-i18n'
import HeaderItem from '@/pc/components/common/Header.vue'
import FooterItem from '@/pc/components/common/Footer.vue'
import Symbols from './symbols/index.vue'
import TradingItem from './trading/index.vue'

const { t } = useI18n()

defineOptions({
  name: 'SymbolMain'
})
</script>

<style lang="scss" scoped>
.symbol-main {
  height: 100%;
  position: relative;
  font-family: $font-family-sf-ui-display;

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
    .banner {
      height: 550px;
      background-image: url('@/assets/images/pc/symbol/banner.png');
      background-size: cover;
      background-position: center center;
      background-repeat: no-repeat;
      .title {
        font-size: 80px;
        font-weight: 800;
        line-height: 132px;
        padding: 212px 229px 24px;
      }
      .desc {
        font-size: 24px;
        font-weight: 500;
        line-height: 36px;
        padding: 0 229px;
      }
    }
    .symbol-content {
      background: linear-gradient(180deg, #064854 0%, #f2f2f2 37%);
    }
  }
}
</style>
