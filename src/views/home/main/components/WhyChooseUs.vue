<template>
  <div class="stats-section">
    <swiper
      class="stats-swiper"
      :modules="[Autoplay, FreeMode]"
      :slides-per-view="'auto'"
      :space-between="12"
      :loop="true"
      :free-mode="{
        enabled: true,
        momentum: false
      }"
      :autoplay="{
        delay: 0,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
      }"
      :speed="3000"
    >
      <swiper-slide v-for="(stat, index) in stats" :key="index" class="stat-slide">
        <div class="stat-item">
          <div class="stat-icon">
            <img :src="stat.icon" :alt="stat.description" />
          </div>
          <div class="stat-text">
            <p class="stat-title">{{ stat.title }}</p>
            <p class="stat-description">{{ stat.description }}</p>
          </div>
        </div>
      </swiper-slide>
    </swiper>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, FreeMode } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/free-mode'

import stats1 from '@/assets/images/home/stats-1_white.png'
import stats2 from '@/assets/images/home/stats-2_white.png'
import stats3 from '@/assets/images/home/stats-3_white.png'
import stats4 from '@/assets/images/home/stats-4_white.png'

defineOptions({
  name: 'WhyChooseUs'
})

const stats = ref([
  { icon: stats1, title: '100K+', description: 'Prop Traders' },
  { icon: stats2, title: '95%', description: 'Max Profit Split' },
  { icon: stats3, title: '$48M+', description: 'Total Payouts' },
  { icon: stats4, title: '12.1H', description: 'Average Payout Time' }
])
</script>

<style lang="scss" scoped>
.stats-section {
  position: relative;
  z-index: 10;
  margin-top: -100px;
  padding: 0 16px;
  overflow: hidden;
  font-family: Poppins;

  * {
    font-family: Poppins;
  }
}

.stats-swiper {
  width: 100%;
  height: auto;
  overflow: visible;

  .swiper-wrapper {
    transition-timing-function: linear;
  }
}

.stat-slide {
  width: auto;
}

.stat-item {
  display: flex;
  align-items: center;
  height: 100px;
  padding: 16px;
  background: rgba($bg-dark-4, 0.5);
  background: linear-gradient(90deg, rgb(255 255 255 / 5%) 0%, rgb(255 255 255 / 4%) 100%);
  color: #fff;
  gap: 10px;
  flex-shrink: 0;
  user-select: none;
  min-width: 200px;
  border-radius: 20px;
  border: 1px solid rgb(255 255 255 / 16%);
  backdrop-filter: blur(13.4px);
}

.stat-icon {
  width: 48px;
  height: 48px;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
}

.stat-text {
  text-align: left;
}

.stat-title {
  margin: 0;

  // font-family: $font-family-sf-ui-display;
  font-size: 20px;
  font-weight: 600;
  line-height: 1;
}

.stat-description {
  margin-top: 4px;

  // color: $primary-light-blue;
  // font-family: $font-family-sf-ui-display;
  font-size: 14px;
  font-weight: normal;
  line-height: 1;
}
</style>
