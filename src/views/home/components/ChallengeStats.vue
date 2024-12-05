<template>
  <div class="challenge-stats">
    <div class="stats-container">
      <van-grid :column-num="2" :border="false" :gutter="8">
        <van-grid-item v-for="(stat, index) in stats" :key="index">
          <div class="stat-item">
            <template v-if="stat.highlight">
              <div class="label">{{ stat.label }}</div>
              <div class="value highlight">{{ stat.value }}</div>
              <div class="desc highlight-desc" v-if="stat.desc">{{ stat.desc }}</div>
            </template>
            <template v-else>
              <div class="label">{{ stat.label }}</div>
              <div class="value">{{ stat.value }}</div>
              <div class="desc" v-if="stat.desc">{{ stat.desc }}</div>
            </template>
          </div>
        </van-grid-item>
      </van-grid>
    </div>
  </div>
</template>

<script setup>
const stats = [
  {
    label: 'Achievable',
    value: '5-10%',
    desc: 'Profit Targets',
    highlight: true
  },
  {
    label: 'Bi-weekly',
    value: 'Payout Circle',
    highlight: false
  },
  {
    label: 'Up to',
    value: '$200,000',
    desc: 'Simulated Funds',
    highlight: true
  },
  {
    label: 'Start from only',
    value: '$48',
    desc: 'Refundable Upon First Payout',
    highlight: true
  }
]
</script>

<style lang="scss" scoped>
.challenge-stats {
  padding: 0 16px;
  margin-top: -165px;
  position: relative;
  z-index: 3;

  .stats-container {
    display: flex;
    justify-content: center;
    align-items: center;
    background: url('@/assets/images/pic_bg@2x.png') no-repeat center/100% 100%;
    border-radius: 24px;
    padding: 8px;
    aspect-ratio: 1;
    width: 100%;
  }

  .van-grid {
    :deep(.van-grid) {
      background-color: transparent;
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      grid-template-rows: repeat(2, 1fr);
      gap: 8px;
      height: 100%;
    }

    :deep(.van-grid-item__content) {
      padding: 0;
      background-color: transparent;
      height: 100%;
      aspect-ratio: 1;
    }
  }

  .stat-item {
    background: rgb(255 255 255 / 15%);
    backdrop-filter: blur(10px);
    border-radius: 30px;
    height: 100%;
    width: 100%;
    padding: 12px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    gap: 4px;

    .label {
      font-weight: bold;
      font-size: 18px;
      color: #03242a;
      line-height: 22px;
    }

    .value {
      font-weight: bold;
      font-size: 13px;
      color: #0a7f96;
      line-height: 16px;

      &.highlight {
        color: #ff6b35;
        font-size: 20px;
      }
    }

    .desc {
      margin-top: 6px;
      font-size: 13px;
      color: #0a7f96;
      line-height: 16px;
      font-style: normal;

      &.highlight-desc {
        color: #06f;
      }
    }
  }
}
</style>
