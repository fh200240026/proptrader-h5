<template>
  <div class="contact-info">
    <h3>{{ t('HOME.CONTACT.COMPANY_NAME') }}</h3>
    <p>VPROP TECHNOLOGY PTE. LTD</p>
    <h3>{{ t('HOME.CONTACT.TITLE') }}</h3>
    <a href="mailto:support@vproptrader.com">support@vproptrader.com</a>
    <!-- <a href="tel:+6581533380">+65 81533380</a> -->

    <h3>{{ t('HOME.CONTACT.REGISTERED_ADDRESS') }}</h3>
    <p>2 VENTURE DRIVE, VISION EXCHANGE, SINGAPORE 608526</p>
    <p class="footer-info-text">
      All information provided on this site is intended solely for educational purposes related to
      trading on financial markets and does not serve in any way as a specific investment
      recommendation, business recommendation, investment opportunity analysis or similar general
      recommendation regarding the trading of investment instruments. V Prop Trder only provides
      services of simulated trading and educational tools for traders. The information on this site
      is not directed at residents in any country or jurisdiction where such distribution or use
      would be contrary to local laws or regulations. V Prop Trder companies do not act as a broker.
      The offered technical solution for the V Prop Trder platforms and data feed is powered by
      liquidity providers.
    </p>
    <p class="footer-copyright">Copyright © 2025 VPropTrader. All Rights Reserved</p>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<style lang="scss" scoped>
.contact-info {
  padding: 24px 16px;
  color: rgb(255 255 255 / 80%);
  font-family: $font-family-sf-ui-display;
  font-size: 12px;
  text-align: left;
  border-top: 1px solid rgb(255 255 255 / 30%);

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-pro-display !important;
  }

  h3 {
    margin: 24px 0 8px;
    color: #fff;
    font-size: 14px;
    font-weight: 500;

    &:first-child {
      margin-top: 0;
    }
  }

  a {
    display: block;
    color: rgb(255 255 255 / 80%);
    text-decoration: none;
    margin-bottom: 6px;

    &:hover {
      color: #fff;
    }
  }

  p {
    line-height: 1.5;
    margin: 8px 0 0;
  }

  .footer-info-text {
    margin-top: 32px;
    text-align: center;
  }

  .footer-copyright {
    color: #fff;
    text-align: center;
    margin-top: 16px;
  }
}
</style>
