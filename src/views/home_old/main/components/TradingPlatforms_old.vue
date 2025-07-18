<template>
  <div class="trading-platforms">
    <h2 class="section-title">{{ t('HOME.TRADING_PLATFORMS.TITLE') }}</h2>
    <p class="section-subtitle">{{ t('HOME.TRADING_PLATFORMS.SUBTITLE') }}</p>

    <div class="platforms-container">
      <div v-for="(platform, index) in platforms" :key="index" class="platform-card">
        <div class="platform-icon">
          <img :src="platform.icon" :alt="platform.name" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

defineOptions({
  name: 'TradingPlatforms'
})

const { t } = useI18n()

// 交易平台数据
const platforms = ref([
  {
    name: 'Platform 1',
    icon: new URL('@/assets/images/home/trading-platform-1.png', import.meta.url).href
  },
  {
    name: 'Platform 2',
    icon: new URL('@/assets/images/home/trading-platform-2.png', import.meta.url).href
  },
  {
    name: 'Platform 3',
    icon: new URL('@/assets/images/home/trading-platform-3.png', import.meta.url).href
  },
  {
    name: 'Platform 4',
    icon: new URL('@/assets/images/home/trading-platform-4.png', import.meta.url).href
  },
  {
    name: 'Platform 5',
    icon: new URL('@/assets/images/home/trading-platform-5.png', import.meta.url).href
  }
])
</script>

<style lang="scss" scoped>
.trading-platforms {
  position: relative;
  margin-top: 30px;
  padding: 40px 20px;
  text-align: center;

  .section-title {
    color: #fff;
    font-family: $font-family-sf-ui-display;
    font-size: 30px;
    font-weight: 800;
    text-align: center;
    margin-bottom: 16px;
    line-height: 32px;
  }

  .section-subtitle {
    margin: 0 auto 28px;
    padding: 0 20px;
    color: rgb(255 255 255 / 80%);
    font-family: $font-family-sf-ui-display;
    font-size: 16px;
    font-weight: 400;
    font-weight: normal;
    text-align: center;
    max-width: 320px;
    line-height: 26px;
  }

  .platforms-container {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 16px;
    max-width: 320px;
    margin: 0 auto;
  }

  .platform-card {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 0 0 calc(33.333% - 16px); // 每行最多3个，减去gap的影响
    width: 100%;
    background: linear-gradient(
      138deg,
      rgb(34 85 99 / 80%) 2%,
      rgb(13 35 50 / 80%) 49%,
      rgb(34 85 99 / 80%) 98%
    );
    aspect-ratio: 1;
    border-radius: 12px;
    transition: all 0.3s ease;
    border: 1px solid rgb(255 255 255 / 10%);
    backdrop-filter: blur(10px);

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgb(0 0 0 / 30%);
      border-color: rgb(255 255 255 / 20%);
    }

    .platform-icon {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 60%;
      height: 60%;

      img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        filter: brightness(1.1);
      }
    }
  }
}
</style>
