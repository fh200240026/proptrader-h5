<template>
  <div class="challenge-stats">
    <div class="stats-container">
      <div class="stats-grid">
        <div v-for="(stat, index) in stats" :key="index" class="stat-item">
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
      </div>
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
  position: relative;
  z-index: 10;
  padding: 0 16px;
  margin-top: -165px;

  .stats-container {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 266px;
    padding: 20px 18px;
    background: url('@/assets/images/pic_bg@2x.png') no-repeat center/100% 100%;
    border-radius: 24px;
    box-sizing: border-box;
  }

  .stats-grid {
    display: flex;
    width: 100%;
    height: 100%;
    max-width: 400px; // 控制最大宽度
    flex-wrap: wrap;
    gap: 16px;

    .stat-item {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      flex: 1 1 calc(50% - 8px); // 减去间距的一半
      height: calc(50% - 8px); // 减去间距的一半
      padding: 12px;
      background: rgb(255 255 255 / 60%);
      will-change: opacity;
      text-align: center;
      backdrop-filter: blur(10px);
      border-radius: 24px;
      box-sizing: border-box;

      .label {
        color: $text-black-1;
        font-family: $font-family-bold;
        font-size: 14px;
        line-height: 18px;
        margin-bottom: 4px;
      }

      .value {
        color: #0a7f96;
        font-family: $font-family-bold;
        font-size: 12px;
        line-height: 16px;

        &.highlight {
          color: $primary-color;
          font-size: 16px;
        }
      }

      .desc {
        color: #0a7f96;
        font-size: 11px;
        margin-top: 4px;
        line-height: 14px;
        font-style: normal;

        &.highlight-desc {
          color: #06f;
        }
      }
    }
  }
}
</style>
