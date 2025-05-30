<template>
  <div class="banner-free-2000-container" :style="{ backgroundImage: `url(${bannerBg})` }">
    <div class="banner-content">
      <h1 class="title">
        {{ t('HOME.BANNER.FUNDED2000.TITLE_LINE1') }}<br />
        {{ t('HOME.BANNER.FUNDED2000.TITLE_LINE2') }}<br />
        {{ t('HOME.BANNER.FUNDED2000.TITLE_LINE3') }}
      </h1>
      <p class="subtitle">{{ t('HOME.BANNER.FUNDED2000.SUBTITLE') }}</p>
      <button class="claim-now-btn" @click="handleButtonClick">
        {{ t('HOME.BANNER.FUNDED2000.CHALLENGE_NOW') }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import bannerBg from '@/assets/images/banner/banner-funded-2000@2x.png'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

defineOptions({
  name: 'BannerFree1000'
})

const emit = defineEmits(['handleBannerClick'])
const props = defineProps({
  bannerData: {
    type: Object,
    required: true
  }
})

const handleButtonClick = () => {
  emit('handleBannerClick', props.bannerData)
}
</script>

<style lang="scss" scoped>
.banner-free-2000-container {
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
    font-size: 36px;
    font-weight: bold;
    font-weight: 800;
    text-align: center;
    margin-bottom: 20px;
    line-height: 1.3;
    line-height: normal;
    letter-spacing: 0;
    font-variation-settings: 'opsz' auto;
    background-clip: text;
    background: linear-gradient(180deg, #ffffff 0%, #ff7b00 94%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    text-fill-color: transparent;
  }

  .subtitle {
    background: linear-gradient(180deg, #fff 0%, #fff 98%);
    font-family: $font-family-sf-pro-display;
    font-size: 19px;
    font-weight: normal;
    font-weight: 500;
    text-align: center;
    margin-bottom: 24px;
    line-height: normal;
    letter-spacing: 0;
    font-variation-settings: 'opsz' auto;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    opacity: 0.9;
  }

  .claim-now-btn {
    height: 42px;
    padding: 8px;
    color: white;
    font-size: 16px;
    font-weight: bold;
    font-weight: 500;
    min-width: 134px;
    background-color: #e25728;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: background-color 0.3s ease;
    line-height: 18px;

    &:hover {
      transform: scale(0.98);
      opacity: 0.9;
    }
  }
}
</style>
