<template>
  <div class="banner-affiliate-container" :style="{ backgroundImage: `url(${bannerBg})` }">
    <div class="banner-content">
      <h1 class="title">{{ t('HOME.BANNER.AFFILIATE.TITLE') }}</h1>
      <h2 class="subtitle">{{ t('HOME.BANNER.AFFILIATE.SUBTITLE') }}</h2>
      <button class="learn-more-btn" @click="handleButtonClick">
        {{ t('HOME.BANNER.AFFILIATE.LEARN_MORE_BTN') }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import bannerBg from '@/assets/images/banner/banner-affiliate@2x.png'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

defineOptions({
  name: 'BannerAffiliate'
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
.banner-affiliate-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  padding: 20px;
  color: #fff;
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
    color: #fff;
    font-size: 38px;
    font-weight: bold;
    font-weight: 800;
    text-align: center;
    margin-bottom: 0;
    line-height: 46px;
    letter-spacing: 0;
    font-variation-settings: 'opsz' auto;
  }

  .subtitle {
    display: flex;
    justify-content: center;
    color: #fff;
    font-size: 38px;
    font-weight: normal;
    font-weight: 800;
    text-align: center;
    margin-bottom: 50px;
    line-height: 46px;
    letter-spacing: 0;
    font-variation-settings: 'opsz' auto;
  }

  .learn-more-btn {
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
