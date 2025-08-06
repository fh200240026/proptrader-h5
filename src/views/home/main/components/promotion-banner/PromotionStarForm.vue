<template>
  <div class="promotion-star-form-container" @click="handleBannerClick">
    <img :src="bannerBackground" alt="promotion banner" class="banner-img" />
    <div class="content-overlay">
      <div class="global-deal">{{ $t('HOME.BANNER.STAR_FROM.PROMOTION_GLOBAL_DEAL') }}</div>
      <h2 class="challenge-title">{{ $t('HOME.BANNER.STAR_FROM.PROMOTION_CHALLENGE_TITLE') }}</h2>
      <div class="price-tag" v-html="$t('HOME.BANNER.STAR_FROM.PROMOTION_PRICE_TAG')"></div>
      <button class="action-btn" @click.stop="handleBannerClick">
        {{ $t('HOME.BANNER.STAR_FROM.PROMOTION_BUTTON') }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { defineEmits, defineProps } from 'vue'
import bannerBackground from '@/assets/images/banner/banner-background-193411602953293414.webp'

defineOptions({
  name: 'PromotionStarForm'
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
.promotion-star-form-container {
  position: relative;
  width: 100%;
  aspect-ratio: 347 / 132;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  background-color: #0d0f28;
}

.banner-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.9;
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

.global-deal {
  position: absolute;
  top: 15px;
  left: 30px;
  color: #fff;
  font-family: Poppins;
  font-size: 8.276px;
  font-weight: 500;
  opacity: 0.8;
  font-style: normal;
  line-height: 117%; /* 9.682px */
  text-transform: capitalize;
}

.challenge-title {
  position: absolute;
  top: 25px;
  left: 28px;
  background: linear-gradient(180deg, #d9e5ff 22.34%, #407fff 79.79%);
  font-family: Poppins;
  font-size: 20.689px;
  font-weight: 700;
  font-style: normal;
  line-height: 117%; /* 24.206px */
  text-transform: uppercase;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.price-tag {
  position: absolute;
  top: 57px;
  left: 30px;

  // border: 1px solid rgb(59 118 236 / 40%);
  color: #fff;
  font-family: Poppins;
  font-size: 13.004px;
  font-weight: 700;
  border-radius: 20px;
  font-style: normal;
  line-height: 117%; /* 15.215px */
  text-transform: capitalize;

  :deep(.price-tag-number) {
    color: #97baff;
    margin-left: 2px;
    text-shadow: 0 0 0.857px rgb(234 241 255 / 45%);
    font-family: Poppins;
    font-size: 13.004px;
    font-style: normal;
    font-weight: 700;
    line-height: 117%; /* 15.215px */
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
