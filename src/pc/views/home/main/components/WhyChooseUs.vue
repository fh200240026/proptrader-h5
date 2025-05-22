<template>
  <div class="pc-why-choose-us">
    <div class="pc-stats-container">
      <div class="pc-stats-row">
        <div class="pc-stat-item" v-for="(item, index) in statItems" :key="index">
          <template v-if="item.type === 'rating'">
            <div class="pc-rating">
              <div class="pc-logo-container">
                <img
                  src="@/assets/images/logo/logo_white_new.png"
                  :alt="item.description"
                  class="pc-logo-icon"
                />
              </div>
              <div class="pc-rating-container">
                <div class="pc-rating-stars">
                  <span class="pc-star" v-for="i in 5" :key="i"></span>
                </div>
                <span class="pc-score">{{ item.score }}</span>
              </div>
              <div class="pc-trustpilot-container">
                <span class="pc-trustpilot-text">{{ t('HOME.WHY_CHOOSE_US.TRUSTPILOT') }}</span>
              </div>
            </div>
          </template>
          <template v-else>
            <div class="pc-icon-container">
              <img :src="getIconPath(item.type)" :alt="item.description" class="pc-stat-icon" />
            </div>
            <div class="pc-highlight">{{ item.highlight }}</div>
            <div class="pc-description">{{ item.description }}</div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useHomeDataStore } from '@/stores/home-data'
import { useI18n } from 'vue-i18n'

defineOptions({
  name: 'WhyChooseUsPC'
})

const homeDataStore = useHomeDataStore()
const { t } = useI18n()

// 从store中获取productData数据
const productData = computed(() => {
  return homeDataStore.homeData?.productData || []
})

// 将API数据映射到组件所需的格式
const statItems = computed(() => {
  if (!productData.value || productData.value.length === 0) {
    return []
  }

  // 预定义类型映射数组，按照接口返回的数组顺序
  const typeMap = [
    'rating', // Trustpilot
    'cumulative-revenue', // Cumulative Revenue
    'top-earning', // Top-Earning Trader
    'average-return', // Vebson Users
    'countries-worldwide', // Countries Worldwide
    'high-success-rate' // High success rate
  ]

  // 预定义描述文本，不再使用API返回的name
  const descriptionMap = [
    t('HOME.WHY_CHOOSE_US.TRUSTPILOT'),
    t('HOME.WHY_CHOOSE_US.CUMULATIVE_REVENUE'),
    t('HOME.WHY_CHOOSE_US.TOP_EARNING_TRADER'),
    t('HOME.WHY_CHOOSE_US.VEBSON_USERS'),
    t('HOME.WHY_CHOOSE_US.COUNTRIES_WORLDWIDE'),
    t('HOME.WHY_CHOOSE_US.HIGH_SUCCESS_RATE')
  ]

  return productData.value.map((item, index) => {
    const dataContent = item.dataContent
    const type = index < typeMap.length ? typeMap[index] : 'default'
    const description = index < descriptionMap.length ? descriptionMap[index] : 'Default'

    // 根据类型返回不同格式的数据
    if (type === 'rating') {
      return {
        type,
        score: dataContent,
        description
      }
    } else {
      return {
        type,
        highlight: dataContent,
        description
      }
    }
  })
})

const getIconPath = type => {
  const iconMap = {
    'cumulative-revenue': new URL(
      '@/assets/images/home/home-cumulative-revenue@2x.png',
      import.meta.url
    ).href,
    'top-earning': new URL('@/assets/images/home/home-top-earning-trader@2x.png', import.meta.url)
      .href,
    'average-return': new URL('@/assets/images/home/home-average-return@2x.png', import.meta.url)
      .href,
    'countries-worldwide': new URL(
      '@/assets/images/home/home-countries-worldwide@2x.png',
      import.meta.url
    ).href,
    'high-success-rate': new URL(
      '@/assets/images/home/home-high-success-rate@2x.png',
      import.meta.url
    ).href,
    default: new URL('@/assets/images/home/home-default@2x.png', import.meta.url).href
  }
  return iconMap[type] || new URL('@/assets/images/logo/logo_white_new.png', import.meta.url).href
}
</script>

<style lang="scss" scoped>
.pc-why-choose-us {
  position: relative;
  z-index: 2;
  width: 100%;
  margin-top: -60px;
  padding: 0 8%;
}

.pc-stats-container {
  max-width: 1200px;
  margin: 0 auto;
  background: rgb(0 0 0 / 20%);
  backdrop-filter: blur(20px);
  border-radius: 10px;
  border: 1px solid rgb(87 112 143 / 30%);
  overflow: hidden;
  box-shadow: 0 10px 30px rgb(0 0 0 / 20%);
}

.pc-stats-row {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  padding: 0;
}

.pc-stat-item {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 180px;
  padding: 30px 20px;
  text-align: center;
  box-sizing: border-box;

  &:not(:last-child) {
    border-right: 1px solid rgb(87 112 143 / 20%);
  }

  .pc-icon-container {
    margin-bottom: 15px;

    .pc-stat-icon {
      width: 36px;
      height: 36px;
      object-fit: contain;
    }
  }

  .pc-rating {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 15px;

    .pc-logo-container {
      .pc-logo-icon {
        height: 36px;
        object-fit: contain;
      }
    }

    .pc-rating-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-top: 8px;

      .pc-rating-stars {
        display: flex;
        gap: 3px;
        margin-bottom: 5px;

        .pc-star {
          width: 16px;
          height: 16px;
          background-image: url('@/assets/images/home/star-filled.png');
          background-size: cover;
        }
      }

      .pc-score {
        color: #fff;
        font-size: 18px;
        font-weight: 700;
      }
    }

    .pc-trustpilot-container {
      margin-top: 5px;

      .pc-trustpilot-text {
        color: rgb(255 255 255 / 80%);
        font-size: 14px;
      }
    }
  }

  .pc-highlight {
    background: linear-gradient(181deg, #fbff6f 14%, #73d00f 108%);
    font-size: 20px;
    font-weight: 700;
    margin-bottom: 8px;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .pc-description {
    color: rgb(255 255 255 / 70%);
    font-size: 14px;
    line-height: 1.4;
  }
}

// 响应式样式
@media (width <= 1400px) {
  .pc-stats-row {
    grid-template-columns: repeat(3, 1fr);
  }

  .pc-stat-item {
    &:nth-child(3n) {
      border-right: none;
    }

    &:nth-child(n + 4) {
      border-top: 1px solid rgb(87 112 143 / 20%);
    }
  }
}

@media (width <= 900px) {
  .pc-stats-row {
    grid-template-columns: repeat(2, 1fr);
  }

  .pc-stat-item {
    &:nth-child(3n) {
      border-right: 1px solid rgb(87 112 143 / 20%);
    }

    &:nth-child(2n) {
      border-right: none;
    }

    &:nth-child(n + 3) {
      border-top: 1px solid rgb(87 112 143 / 20%);
    }
  }
}
</style>
