<template>
  <div class="promotion-free-1000-container" @click="handleBannerClick">
    <img :src="bannerBackground" alt="promotion banner" class="banner-img" />
    <div class="content-overlay">
      <div class="text-content">
        <div class="title" v-html="$t('HOME.BANNER.FREE_1000.PROMOTION_TITLE')"></div>
        <button class="action-btn" @click.stop="handleBannerClick">
          {{ $t('HOME.BANNER.FREE_1000.PROMOTION_BUTTON') }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineEmits, defineProps } from 'vue'
import bannerBackground from '@/assets/images/banner/banner-background-1928326217374760961.webp'

defineOptions({
  name: 'PromotionFree1000'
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
.promotion-free-1000-container {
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

.title {
  position: absolute;
  top: 18px;
  left: 30px;
  margin: 0;
  color: #fff;
  font-family: Poppins;
  font-size: 18.02px;
  font-weight: 700;
  font-style: normal;
  line-height: 117%; /* 21.084px */
  text-transform: capitalize;

  :deep(.highlight) {
    background: linear-gradient(100deg, #a9c6ff 5.38%, #3b76ec 94.62%);
    background-clip: text;
    -webkit-text-fill-color: transparent;
    font-family: Poppins;
    font-size: 18.02px;
    font-style: normal;
    font-weight: 700;
    line-height: 117%; /* 21.084px */
    text-transform: capitalize;
  }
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
