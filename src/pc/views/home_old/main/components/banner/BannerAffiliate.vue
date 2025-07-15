<template>
  <div class="pc-banner-affiliate-container" :style="{ backgroundImage: `url(${bannerBg})` }">
    <div class="pc-banner-content">
      <div class="pc-text-container">
        <h1 class="pc-title">{{ t('HOME.BANNER.AFFILIATE.TITLE') }}</h1>
        <h2 class="pc-subtitle">{{ t('HOME.BANNER.AFFILIATE.SUBTITLE') }}</h2>
        <button class="pc-learn-more-btn" @click="handleButtonClick">
          {{ t('HOME.BANNER.AFFILIATE.LEARN_MORE_BTN') }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import bannerBg from '@/assets/images/banner/banner-affiliate@2x.png'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

defineOptions({
  name: 'PCBannerAffiliate'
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
.pc-banner-affiliate-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  width: 100%;
  height: 600px;
  padding: 0 10%;
  color: #fff;
  font-family: $font-family-sf-ui-display;
  text-align: left;
  background-size: cover;
  background-position: center;
  box-sizing: border-box;
}

.pc-banner-content {
  display: flex;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
}

.pc-text-container {
  max-width: 600px;

  .pc-title {
    color: #fff;
    font-size: 54px;
    font-weight: 800;
    margin-bottom: 10px;
    line-height: 1.2;
    letter-spacing: 0;
  }

  .pc-subtitle {
    color: #fff;
    font-size: 42px;
    font-weight: 700;
    margin-bottom: 40px;
    line-height: 1.2;
    letter-spacing: 0;
  }

  .pc-learn-more-btn {
    height: 52px;
    padding: 12px 30px;
    color: white;
    font-size: 18px;
    font-weight: 600;
    min-width: 180px;
    background-color: $primary-color;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s ease;
    letter-spacing: 0.5px;

    &:hover {
      background-color: #f06633;
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgb(0 0 0 / 20%);
    }

    &:active {
      transform: translateY(0);
      box-shadow: 0 2px 8px rgb(0 0 0 / 20%);
    }
  }
}

// 响应式样式
@media (width <= 1600px) {
  .pc-banner-affiliate-container {
    height: 550px;
  }

  .pc-text-container {
    .pc-title {
      font-size: 48px;
    }

    .pc-subtitle {
      font-size: 36px;
      margin-bottom: 36px;
    }
  }
}

@media (width <= 1280px) {
  .pc-banner-affiliate-container {
    height: 500px;
  }

  .pc-text-container {
    .pc-title {
      font-size: 42px;
    }

    .pc-subtitle {
      font-size: 32px;
      margin-bottom: 30px;
    }

    .pc-learn-more-btn {
      height: 48px;
      font-size: 16px;
      min-width: 160px;
    }
  }
}

@media (width <= 1024px) {
  .pc-banner-affiliate-container {
    height: 450px;
    padding: 0 6%;
  }

  .pc-text-container {
    .pc-title {
      font-size: 38px;
    }

    .pc-subtitle {
      font-size: 28px;
      margin-bottom: 26px;
    }
  }
}
</style>

.pc-title {
