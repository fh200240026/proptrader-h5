<template>
  <div class="banner-buy1get1-container" :style="{ backgroundImage: `url(${bannerBg})` }">
    <div class="banner-content">
      <h1 class="title">
        <span class="title-main">{{ t('HOME.BANNER.BUY1GET1.TITLE_PART1') }}</span>
        <span class="title-highlight">{{ t('HOME.BANNER.BUY1GET1.TITLE_PART2') }}</span>
      </h1>
      <h2 class="subtitle">
        {{ t('HOME.BANNER.BUY1GET1.SUBTITLE_LINE1') }} <br />
        {{ t('HOME.BANNER.BUY1GET1.SUBTITLE_LINE2') }}
      </h2>
      <button class="get-it-btn" @click="handleButtonClick">
        {{ t('HOME.BANNER.BUY1GET1.GET_IT_BTN') }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import bannerBg from '@/assets/images/banner/banner-buy1get1@2x.png'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

defineOptions({
  name: 'BannerBuy1Get1'
})

const props = defineProps({
  bannerData: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['handleBannerClick'])

const handleButtonClick = () => {
  emit('handleBannerClick', props.bannerData)
}
</script>

<style lang="scss" scoped>
.banner-buy1get1-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  padding: 20px;
  color: #fff; // 根据设计稿调整颜色
  font-family: $font-family-sf-ui-display;
  text-align: center;
  background-size: cover;
  background-position: center;
  box-sizing: border-box;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
  }
}

.banner-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: -44px;

  .title {
    display: flex;
    justify-content: center;
    align-items: flex-end;
    background: linear-gradient(90deg, #fff 5%, #ffc445 57%, $primary-color 94%);
    font-size: 38px;
    font-weight: bold;
    font-weight: 800;
    font-weight: 800;
    text-align: center;
    margin-bottom: 10px;
    line-height: 46px;
    letter-spacing: 0.03em;
    font-variation-settings: 'opsz' auto;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .title-main {
    color: #fff;
  }

  .title-highlight {
    color: $primary-color;
    margin-left: 0.25em;
  }

  .subtitle {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: #fff;
    font-size: 15px;
    font-weight: 500;
    text-align: center;
    margin-bottom: 20px;
    line-height: 1.4;
    letter-spacing: 0;
    font-variation-settings: 'opsz' auto;
  }

  .get-it-btn {
    height: 42px;
    padding: 8px;
    color: white;
    font-size: 16px;
    font-weight: bold;
    font-weight: 500;
    min-width: 134px;
    background-color: $primary-color;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: background-color 0.3s ease;
    line-height: 18px;

    &:active {
      transform: scale(0.98);
      opacity: 0.9;
    }
  }
}
</style>
