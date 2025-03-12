<template>
  <div class="why-choose-us">
    <h2 class="section-title">Why Choose Vebson???</h2>
    <div class="stats-container">
      <vue3-seamless-scroll :list="statItems" :step="0.5" direction="left">
        <div class="stat-item" v-for="(item, index) in statItems" :key="index">
          <div class="icon-container">
            <img src="@/assets/images/logo/logo_white.png" :alt="item.label" class="stat-icon" />
          </div>
          <template v-if="item.type === 'rating'">
            <div class="rating">
              <span class="score">{{ item.score }}</span>
              <div class="stars">
                <i v-for="n in 5" :key="n" class="star-icon"></i>
              </div>
            </div>
          </template>
          <template v-else>
            <div class="amount">{{ item.amount }}</div>
          </template>
          <span class="label">{{ item.label }}</span>
        </div>
      </vue3-seamless-scroll>
    </div>
  </div>
</template>

<script>
import { defineComponent, ref } from 'vue'
import { Vue3SeamlessScroll } from 'vue3-seamless-scroll'

export default defineComponent({
  name: 'WhyChooseUs',
  components: {
    Vue3SeamlessScroll
  },
  setup() {
    // 复制数据以确保有足够的项目触发滚动
    const baseItems = [
      {
        type: 'rating',
        score: '4.7',
        label: 'Trustpilot'
      },
      {
        type: 'amount',
        amount: '$100+ Million',
        label: 'Cumulative Revenue'
      },
      {
        type: 'amount',
        amount: '$403,335+',
        label: 'Top-Earning Trader'
      },
      {
        type: 'amount',
        amount: '$100+ Million',
        label: 'Average Payout'
      },
      {
        type: 'amount',
        amount: '195+',
        label: 'Countries Worldwide'
      },
      {
        type: 'amount',
        amount: '80%',
        label: 'High success rate'
      }
    ]

    // 复制数据以确保有足够的项目触发滚动
    const statItems = ref([...baseItems])

    return {
      statItems
    }
  }
})
</script>

<style lang="scss">
.vue3-seamless-wrapper {
  display: flex;
  overflow: auto;
}
</style>

<style lang="scss" scoped>
.why-choose-us {
  position: relative;
  z-index: 1000;
  padding: 24px 16px;
  margin-top: -145px;

  .section-title {
    color: #fff;
    font-family: $font-family-sf;
    font-size: 14px;
    font-weight: 600;
    line-height: 18px;
    text-align: center;
    margin-bottom: 16px;
  }

  .stats-container {
    position: relative;
    width: 100%;
    height: 104px; // 设置足够的高度容纳内容
    // overflow: hidden;
  }

  .vue3-seamless-wrapper {
    display: flex;
    overflow: auto;
  }

  .stats-row {
    display: flex;
    flex-wrap: nowrap;
    height: 80px !important;
    padding: 12px 0;
    overflow: hidden !important;
  }

  .stat-item {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 120px;
    height: 80px;
    padding: 12px;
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
      margin-bottom: 4px;

      .stat-icon {
        width: 24px;
        height: 24px;
        object-fit: contain;
      }
    }

    .rating {
      .score {
        color: #fff;
        font-family: $font-family-semibold;
        font-size: 18px;
      }

      .stars {
        display: flex;
        justify-content: center;
        gap: 2px;
        margin-top: 4px;

        .star-icon {
          width: 12px;
          height: 12px;
          background: #ffd700;
        }
      }
    }

    .amount {
      color: #fff;
      font-family: $font-family-semibold;
      font-size: 18px;
      margin-bottom: 4px;
    }

    .label {
      color: rgb(255 255 255 / 60%);
      font-size: 12px;
    }
  }
}
</style>
