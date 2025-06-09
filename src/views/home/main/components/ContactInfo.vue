<template>
  <div class="contact-info">
    <h3>{{ t('HOME.CONTACT.COMPANY_NAME') }}</h3>
    <p>VPROP TECHNOLOGY PTE. LTD</p>
    <h3>{{ t('HOME.CONTACT.TITLE') }}</h3>
    <a href="mailto:support@vproptrader.com">support@vproptrader.com</a>
    <!-- <a href="tel:+6581533380">+65 81533380</a> -->

    <h3>{{ t('HOME.CONTACT.REGISTERED_ADDRESS') }}</h3>
    <p>2 VENTURE DRIVE, VISION EXCHANGE, SINGAPORE 608526</p>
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
}
</style>
