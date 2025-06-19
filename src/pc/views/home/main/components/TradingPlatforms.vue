<template>
  <div class="trading-platforms">
    <h2 class="section-title">{{ t('HOME.TRADING_PLATFORMS.TITLE') }}</h2>
    <p class="section-subtitle">{{ t('HOME.TRADING_PLATFORMS.SUBTITLE') }}</p>

    <!-- 滚动区域容器 -->
    <div class="platforms-scroll-area">
      <!-- 第一排滚动 -->
      <div class="platforms-wrapper">
        <div
          class="platforms-container"
          v-optional-scroll="{
            enabled: true,
            speed: 20,
            direction: 'left',
            hover: true,
            inertia: {
              enabled: true,
              force: 0.1,
              threshold: 0.5
            },
            infinite: true
          }"
        >
          <div class="platforms-row">
            <div v-for="(platform, index) in platforms" :key="index" class="platform-card">
              <div class="platform-icon">
                <img :src="platform.icon" :alt="platform.name" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 第二排滚动 -->
      <div class="platforms-wrapper">
        <div
          class="platforms-container"
          v-optional-scroll="{
            enabled: true,
            speed: 20,
            direction: 'right',
            hover: true,
            inertia: {
              enabled: true,
              force: 0.1,
              threshold: 0.5
            },
            infinite: true
          }"
        >
          <div class="platforms-row">
            <div v-for="(platform, index) in platforms" :key="index" class="platform-card">
              <div class="platform-icon">
                <img :src="platform.icon" :alt="platform.name" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'

defineOptions({
  name: 'TradingPlatformsPC'
})

const { t } = useI18n()

// 原始交易平台数据
const originalPlatforms = ref([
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

// 将原始platforms数据拼接多次以实现更平滑的无限滚动
const platforms = computed(() => {
  // 原始数据
  const original = originalPlatforms.value

  // 如果数据为空，直接返回
  if (original.length === 0) return []

  // 拼接原始数据2次，确保足够长的内容
  return [...original, ...original]
})
</script>

<style lang="scss" scoped>
.trading-platforms {
  position: relative;
  margin-top: 80px;
  padding: 52px 0 20px;
  overflow: visible;
  margin-left: auto;
  margin-right: auto;
  font-family: $font-family-sf-ui-display;
  text-align: center;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
  }

  .section-title {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    max-width: 1214px;
    margin: 5px auto 30px;
    padding: 10px 0;
    color: #fff;
    font-size: 64px;
    font-weight: bold;
    text-align: center;
    line-height: 72px;
  }

  .section-subtitle {
    margin: 0 auto 50px;
    padding: 0 20px;
    color: rgb(255 255 255 / 80%);
    font-size: 24px;
    font-weight: 400;
    line-height: 32px;
    text-align: center;
    max-width: 800px;
  }

  .platforms-wrapper {
    position: relative;
    margin-bottom: 30px;
    overflow: visible;
    max-width: 1460px;
    margin-left: auto;
    margin-right: auto;

    &:last-child {
      margin-bottom: 0;
    }

    // &::before {
    //   position: absolute;
    //   top: 0;
    //   left: -16px;
    //   z-index: 2;
    //   width: 64px;
    //   height: 100%;
    //   opacity: 1;
    //   background: linear-gradient(
    //     90deg,
    //     #064551 0%,
    //     rgb(6 69 81 / 80%) 50%,
    //     rgb(6 69 81 / 0%) 100%
    //   );
    //   content: '';
    //   pointer-events: none;
    // }

    // &::after {
    //   position: absolute;
    //   top: 0;
    //   right: -16px;
    //   z-index: 2;
    //   width: 64px;
    //   height: 100%;
    //   transform: rotate(180deg);
    //   opacity: 1;
    //   background: linear-gradient(
    //     90deg,
    //     #064551 0%,
    //     rgb(6 69 81 / 80%) 50%,
    //     rgb(6 69 81 / 0%) 100%
    //   );
    //   content: '';
    //   pointer-events: none;
    // }
  }

  .platforms-scroll-area {
    mask-image: linear-gradient(90deg, transparent, #000 50%, transparent);
  }

  .platforms-container {
    position: relative;
    width: 100%;
    overflow: hidden;
  }

  .platforms-row {
    display: flex;
    gap: 24px;
    padding: 0 24px;
  }

  .platform-card {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 0 0 auto;
    width: 160px;
    height: 160px;

    // background: linear-gradient(
    //   138deg,
    //   rgb(34 85 99 / 80%) 2%,
    //   rgb(13 35 50 / 80%) 49%,
    //   rgb(34 85 99 / 80%) 98%
    // );
    background: #1b4f5c;
    border-radius: 16px;
    transition: all 0.3s ease;
    border: 1px solid rgb(255 255 255 / 10%);
    backdrop-filter: blur(10px);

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
