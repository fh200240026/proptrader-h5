<template>
  <div class="banner-free-2000-container" :style="{ backgroundImage: `url(${bannerBg})` }">
    <div class="banner-content">
      <h1 class="title">
        <!-- {{ t('HOME.BANNER.STAR_FROM.TITLE_LINE1') }}<br />
        {{ t('HOME.BANNER.STAR_FROM.TITLE_LINE2') }}<br /> -->
        We Fund And <br />
        You Trade
      </h1>
      <button class="claim-now-btn" @click="handleButtonClick">
        {{ t('HOME.BANNER.STAR_FROM.CHALLENGE_NOW') }}
      </button>
      <!-- <div class="logo-container">
        <div class="logo-image-wrapper">
          <img
            src="@/assets/images/logo/logo_dark.png"
            alt="V Prop Trader Logo Dark"
            class="logo-image"
          />
          <img
            src="@/assets/images/common/light-effect-1.png"
            alt="Light effect"
            class="light-effect"
          />
        </div>
      </div> -->
    </div>
    <div class="logo-shadow"></div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
// import bannerBg from '@/assets/images/banner/banner-start@2x.png'
import bannerBg from '@/assets/images/home/banner-background_mobile.webp'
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
  position: relative;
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
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-top: -200px;
  gap: 20px;

  .title {
    margin: 30px 0 0;

    // background: linear-gradient(180deg, #fff 0%, #00d7d9 94%);
    background: linear-gradient(91deg, #3b76ec 0.95%, #c3bbff 44.25%, #fff 106.67%);
    font-size: 36px;
    font-weight: bold;
    font-weight: 800;
    text-align: center;
    line-height: 1.3;
    line-height: normal;
    letter-spacing: 0;
    font-variation-settings: 'opsz' auto;
    background-clip: text;
    -webkit-text-fill-color: transparent;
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
    background-color: $primary-color;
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

.logo-container {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 177px;
  height: 143px;
  cursor: pointer;
}

.logo-image-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
}

.logo-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.light-effect {
  position: absolute;
  top: 34px;
  left: 50%;
  z-index: 10;
  width: 84px;
  height: 61px;
  transform: translateX(-50%);
  mix-blend-mode: screen;
  pointer-events: none;
}

.logo-shadow {
  position: absolute;
  bottom: -20px;
  left: 50%;
  z-index: 1;
  width: 263px;
  height: 113px;
  transform: translateX(-50%);
  background-image: url('@/assets/images/home/banner-logo_shadow.png');
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
  pointer-events: none;
}
</style>
