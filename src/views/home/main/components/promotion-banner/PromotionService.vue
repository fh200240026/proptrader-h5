<template>
  <div class="promotion-service-container" @click="handleBannerClick">
    <img :src="bannerBackground" alt="promotion banner" class="banner-img" />
    <div class="content-overlay">
      <div class="text-content">
        <div class="main-title" v-html="$t('HOME.BANNER.SERVICE.PROMOTION_MAIN_TITLE')"></div>
        <div class="subtitle">{{ $t('HOME.BANNER.SERVICE.PROMOTION_SUBTITLE') }}</div>
        <button class="action-btn" @click.stop="handleBannerClick">
          {{ $t('HOME.BANNER.SERVICE.PROMOTION_BUTTON') }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineEmits, defineProps } from 'vue'
import bannerBackground from '@/assets/images/banner/banner-background-1923254591629246465.webp'

defineOptions({
  name: 'PromotionService'
})

const emit = defineEmits(['handleBannerClick'])
const props = defineProps({
  bannerData: {
    type: Object,
    required: true
  }
})

const handleBannerClick = () => {
  emit('handleBannerClick', props.bannerData)
}
</script>

<style lang="scss" scoped>
.promotion-service-container {
  position: relative;
  width: 100%;
  aspect-ratio: 347 / 132;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  background-color: #0d122b;
}

.banner-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.content-overlay {
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;
  padding: 12px 18px;
  box-sizing: border-box;
}

.text-content {
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.main-title {
  position: absolute;
  top: 15px;
  left: 25px;
  margin: 0;
  color: #fff;
  font-family: Poppins;
  font-size: 20.082px;
  font-weight: 700;
  font-style: normal;
  line-height: 117%; /* 23.496px */
  text-transform: capitalize;

  :deep(.highlight) {
    background: linear-gradient(90deg, #a9c6ff 0%, #3b76ec 100%);
    color: #fff;
    font-family: Poppins;
    font-size: 20.082px;
    font-weight: 700;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    font-style: normal;
    line-height: 117%; /* 23.496px */
    text-transform: capitalize;
  }
}

.subtitle {
  position: absolute;
  top: 65px;
  left: 28px;
  margin: 0 0 8px;
  color: #fff;
  font-family: Poppins;
  font-size: 8px;
  font-weight: 400;
  font-style: normal;
  line-height: 117%; /* 9.36px */
  text-transform: capitalize;
}

.action-btn {
  position: absolute;
  bottom: 15px;
  left: 25px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  width: 81px;
  padding: 3px 10px;
  background: #fff;
  color: #3b76ec;
  font-family: Poppins;
  font-size: 10px;
  font-weight: 400;
  text-align: center;
  margin-top: 10px;
  background-color: #fff;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  gap: 2px;
  border-radius: 37px;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;

  &:hover {
    transform: scale(0.95);
    opacity: 0.9;
  }
}
</style>
