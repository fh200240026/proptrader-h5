<template>
  <div class="banner-service-container" :style="{ backgroundImage: `url(${bannerBg})` }">
    <div class="banner-content">
      <h1 class="title">{{ t('HOME.BANNER.SERVICE.TITLE') }}</h1>
      <button class="get-it-now-btn" @click="handleButtonClick">
        {{ t('HOME.BANNER.SERVICE.BUTTON') }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import bannerBg from '@/assets/images/banner/banner-service.webp'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

defineOptions({
  name: 'BannerService'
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
.banner-service-container {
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
  margin-top: -200px;

  .title {
    // display: flex;
    // background: linear-gradient(116deg, #fff 25%, #00c2c5 99%);
    // color: #fff;
    // font-size: 32px;
    // font-weight: bold;
    // font-weight: 800;
    // text-align: center;
    // margin-bottom: 30px;
    // max-width: 90%;
    // line-height: 38px;
    // letter-spacing: 0;
    // font-variation-settings: 'opsz' auto;
    // -webkit-text-fill-color: transparent;
    // background-clip: text;

    color: #fff;
    font-family: Poppins;
    font-size: 28px;
    font-weight: 700;
    text-align: center;
    margin-bottom: 10px;
    max-width: 300px;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
  }

  .get-it-now-btn {
    height: 42px;
    padding: 8px 16px;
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
