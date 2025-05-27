<template>
  <div class="affiliate-banner-pc">
    <div class="banner-content">
      <h1 class="banner-title">{{ t('AFFILIATE.PAGE_TITLE', 'Affiliate') }}</h1>
      <p class="partner-text">{{ t('AFFILIATE.BANNER.PARTNER_TEXT', 'V Prop Trader Partner') }}</p>
      <p class="commission-structure-text">
        {{ t('AFFILIATE.BANNER.COMMISSION_STRUCTURE', 'Commission Structure') }}
      </p>
      <p class="earn-text">
        {{
          t(
            'AFFILIATE.BANNER.EARN_UP_TO',
            'Earn up to 20% in commission paid out for each of your referral efforts!'
          )
        }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>

<style lang="scss" scoped>
.affiliate-banner-pc {
  position: relative;
  display: flex;
  justify-content: flex-start;
  width: 100%;
  height: 550px;
  color: #fff;
  text-align: left;

  &::after {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1;
    width: 100%;
    height: 100%;
    content: '';
    background-image: url('@/pc/assets/images/affiliate/pc-affiliate-banner_mask.png');
    background-size: cover;
    background-position: 100% 100%;
  }

  .banner-content {
    position: relative;
    z-index: 2;
    width: 100%;
    height: 100%;
    max-width: 1460px;
    margin: 0 auto;
  }

  .banner-title {
    margin: 188px 0 0;
    color: #fff;
    font-size: 80px;
    font-weight: 800;
    line-height: 132px;
  }

  .partner-text {
    color: #fff;
    font-size: 24px;
    font-weight: bold;
    line-height: 36px;
  }

  .commission-structure-text {
    color: $primary-color;
    font-size: 24px;
    font-weight: 700;
  }

  .earn-text {
    color: #fff;
    font-size: 24px;
    font-weight: 500;
  }
}
</style>
