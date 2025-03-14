<template>
  <div class="why-choose-us">
    <h2 class="section-title">Why Choose Vebson?</h2>
    <div
      class="stats-container"
      v-optional-scroll="{
        enabled: true,
        speed: 15,
        direction: 'left',
        hover: true,
        inertia: {
          enabled: true,
          force: 0.1,
          threshold: 0.5
        },
        // infinite: false,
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
                  src="@/assets/images/logo/logo_white.png"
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
                <span class="trustpilot-text">Trustpilot</span>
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

<script>
import { defineComponent, ref } from 'vue'

export default defineComponent({
  name: 'WhyChooseUs',
  setup() {
    const baseItems = [
      {
        type: 'rating',
        score: '4.7',
        description: 'Trustpilot'
      },
      {
        type: 'cumulative-revenue',
        highlight: '$100+ Million',
        description: 'Cumulative Revenue'
      },
      {
        type: 'top-earning',
        highlight: '$403,335+',
        description: 'Top-Earning Trader'
      },
      {
        type: 'average-return',
        highlight: '100,000+',
        description: 'Vebson Prop Trader Users'
      },
      {
        type: 'countries-worldwide',
        highlight: '195+',
        description: 'Countries Worldwide'
      },
      {
        type: 'high-success-rate',
        highlight: '80%',
        description: 'High success rate'
      }
    ]

    const statItems = ref([...baseItems])

    const getIconPath = type => {
      const iconMap = {
        'cumulative-revenue': new URL(
          '@/assets/images/home/home-cumulative-revenue@2x.png',
          import.meta.url
        ).href,
        'top-earning': new URL(
          '@/assets/images/home/home-top-earning-trader@2x.png',
          import.meta.url
        ).href,
        'average-return': new URL(
          '@/assets/images/home/home-average-return@2x.png',
          import.meta.url
        ).href,
        'countries-worldwide': new URL(
          '@/assets/images/home/home-countries-worldwide@2x.png',
          import.meta.url
        ).href,
        'high-success-rate': new URL(
          '@/assets/images/home/home-high-success-rate@2x.png',
          import.meta.url
        ).href
      }
      return iconMap[type] || new URL('@/assets/images/logo/logo_white.png', import.meta.url).href
    }

    return {
      statItems,
      getIconPath
    }
  }
})
</script>

<style lang="scss" scoped>
.why-choose-us {
  position: relative;
  z-index: 1000;
  margin-top: -110px;
  padding: 0 0 0 16px;

  .section-title {
    color: #fff;
    font-family: $font-family-sf;
    font-size: 14px;
    font-weight: 600;
    line-height: 18px;
    text-align: center;
    margin-bottom: 12px;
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
      margin-bottom: 13px;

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
        top: -15px;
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
        margin-top: 30px;
        display: flex;
        align-items: flex-start;
        gap: 4px;
      }

      .trustpilot-container {
        display: flex;
        align-items: center;
        gap: 4px;

        .trustpilot-icon {
          width: 12px;
          height: 12px;
        }

        .trustpilot-text {
          color: #fff;
          font-family: $font-family-sf;
          font-size: 10px;
          line-height: 1;
        }
      }

      .score {
        color: #fff;
        font-family: $font-family-sf;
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
      color: #fff;
      font-family: $font-family-sf-bold;
      font-size: 12px;
      line-height: 20px;
      font-weight: 600;
      -webkit-text-fill-color: transparent;
      background-clip: text;

      // text-fill-color: transparent;
    }

    .description {
      color: rgb(255 255 255 / 70%);
      font-size: 12px;
      line-height: 12px;
    }
  }
}
</style>
