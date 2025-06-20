<template>
  <div class="why-choose-us">
    <h2 class="section-title">
      <!-- {{ t('HOME.WHY_CHOOSE_US.TITLE') }} -->
    </h2>
    <div
      class="stats-container"
      v-optional-scroll="{
        enabled: true,
        speed: 8,
        direction: 'left',
        hover: false,
        inertia: {
          enabled: true,
          force: 0.1,
          threshold: 0.5
        },
        infinite: false,
        manualScroll: true,
        // alternate: {
        //   enabled: false,
        //   pauseTime: 2000
        // },
        reset: {
          enabled: true,
          resetStartPauseTime: 1000,
          resetEndPauseTime: 1000
        }
      }"
    >
      <div class="stats-row">
        <div class="stat-item" v-for="(item, index) in statItems" :key="index">
          <template v-if="item.type === 'rating'">
            <div class="rating">
              <div class="logo-container">
                <img
                  src="@/assets/images/logo/logo-white2.png"
                  :alt="item.description"
                  class="logo-icon"
                />
              </div>
              <div class="rating-container">
                <img
                  src="@/assets/images/home/home-group-star@2x.png"
                  alt="rating"
                  class="group-star"
                />
                <span class="score">{{ item.score }}</span>
              </div>

              <div class="trustpilot-container">
                <img
                  src="@/assets/images/home/home-star@2x.png"
                  alt="trustpilot"
                  class="trustpilot-icon"
                />
                <span class="trustpilot-text">{{ t('HOME.WHY_CHOOSE_US.TRUSTPILOT') }}</span>
              </div>
            </div>
          </template>
          <template v-else>
            <div class="icon-container">
              <img :src="getIconPath(item.type)" :alt="item.description" class="stat-icon" />
            </div>
            <div class="highlight">{{ item.highlight }}</div>
            <span class="description">{{ item.description }}</span>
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
  name: 'WhyChooseUs'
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
    // 'high-success-rate', // High success rate
    'reset-account-rate' // Reset Account rate
  ]

  // 预定义描述文本，不再使用API返回的name
  const descriptionMap = [
    t('HOME.WHY_CHOOSE_US.TRUSTPILOT'),
    t('HOME.WHY_CHOOSE_US.CUMULATIVE_REVENUE'),
    t('HOME.WHY_CHOOSE_US.TOP_EARNING_TRADER'),
    t('HOME.WHY_CHOOSE_US.VEBSON_USERS'),
    t('HOME.WHY_CHOOSE_US.COUNTRIES_WORLDWIDE'),
    // t('HOME.WHY_CHOOSE_US.HIGH_SUCCESS_RATE'),
    t('HOME.WHY_CHOOSE_US.RESET_ACCOUNT_RATE')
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
        highlight: index !== 5 ? dataContent : '\u00A0',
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
    'reset-account-rate': new URL(
      '@/assets/images/home/home-high-success-rate@2x.png',
      import.meta.url
    ).href,
    default: new URL('@/assets/images/home/home-default@2x.png', import.meta.url).href
  }
  return iconMap[type] || new URL('@/assets/images/logo/logo-white2.png', import.meta.url).href
}
</script>

<style lang="scss" scoped>
.why-choose-us {
  position: relative;
  z-index: 1000;
  margin-top: -110px;

  // padding: 0 0 0 16px;

  .section-title {
    color: #fff;
    font-family: $font-family-sf-ui-display;
    font-size: 14px;
    font-weight: 600;
    line-height: 18px;
    text-align: center;
    margin-bottom: 12px;
    min-height: 18px;
  }

  .stats-container {
    position: relative;
    width: 100%;
  }

  .stats-row {
    display: flex;
    flex-wrap: nowrap;
  }

  .stat-item {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: start;
    min-width: 120px;
    height: 80px;
    padding: 10px;
    margin-right: 12px;
    background: linear-gradient(148deg, #233c4c 14%, #121f2e 91%);
    text-align: center;
    box-sizing: border-box;
    border: 0.5px solid #57708f;
    border-radius: 2px;
    opacity: 1;
    flex-shrink: 0;
    user-select: none;

    .icon-container {
      display: flex;
      align-items: center;
      margin-bottom: 10px;

      .stat-icon {
        width: 16px;
        height: 16px;
        object-fit: contain;
      }
    }

    .rating {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: start;
      gap: 8px;

      .group-star {
        width: 58px;
        height: 10px;
        object-fit: contain;
      }

      .logo-container {
        position: absolute;
        top: -20px;
        left: -5px;
        display: flex;
        align-items: center;
        gap: 4px;

        .logo-icon {
          width: 50px;
          height: 50px;
          object-fit: contain;
        }
      }

      .rating-container {
        margin-top: 25px;
        display: flex;
        align-items: flex-start;
        gap: 4px;
      }

      .trustpilot-container {
        display: flex;
        align-items: center;
        gap: 2px;
        margin-top: -2px;

        .trustpilot-icon {
          width: 9px;
          height: 9px;
        }

        .trustpilot-text {
          color: #fff;
          font-family: $font-family-sf-ui-display;
          font-size: 10px;
          line-height: 1;
          opacity: 0.8;
        }
      }

      .score {
        color: #fff;
        font-family: $font-family-sf-ui-display;
        font-size: 10px;
        line-height: 1;
      }

      .stars {
        display: flex;
        gap: 2px;
        margin-top: 4px;

        .star-icon {
          width: 12px;
          height: 12px;
        }
      }
    }

    .highlight {
      background: linear-gradient(181deg, #fbff6f 14%, #73d00f 108%);
      font-family: $font-family-sf-ui-display;
      font-size: 12px;
      font-weight: 600;
      -webkit-text-fill-color: transparent;
      line-height: 20px;
      background-clip: text;

      // text-fill-color: transparent;
    }

    .description {
      color: rgb(255 255 255 / 70%);
      font-family: $font-family-sf-ui-display;
      font-size: 10px;
      font-weight: normal;
      line-height: 10px;
    }
  }
}
</style>
