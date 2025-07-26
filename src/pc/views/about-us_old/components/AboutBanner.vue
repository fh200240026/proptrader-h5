<template>
  <div class="about-banner-pc">
    <div class="banner-content">
      <h1 class="banner-title">{{ t('PC.ABOUT_US.BANNER.TITLE') }}</h1>
      <p class="subtitle-text">{{ t('PC.ABOUT_US.BANNER.SUBTITLE') }}</p>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>

<style lang="scss" scoped>
.about-banner-pc {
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
    background-image: url('@/pc/assets/images/about-us/pc-about-us-banner_mask.png');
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
    margin: 188px 0 20px;
    color: #fff;
    font-size: 80px;
    font-weight: 800;
    line-height: 132px;
  }

  .subtitle-text {
    color: #fff;
    font-size: 24px;
    font-weight: 500;
    line-height: 36px;
  }
}
</style>
