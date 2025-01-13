<template>
  <div class="challenge-stats">
    <div class="stats-container">
      <div class="stats-grid">
        <div v-for="(stat, index) in stats" :key="index" class="stat-item">
          <div class="label">{{ stat.label }}</div>
          <div class="value">{{ stat.value }}</div>
          <div class="desc">{{ stat.desc }}</div>
          <!-- <template v-else>
            <div class="label">{{ stat.label }}</div>
            <div class="value">{{ stat.value }}</div>
            <div class="desc" v-if="stat.desc">{{ stat.desc }}</div>
          </template> -->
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
    desc: 'Profit Targets'
  },
  {
    label: 'Bi-weekly',
    value: '',
    desc: 'Payout Circle'
  },
  {
    label: 'Up to',
    value: '$200,000',
    desc: 'Simulated Funds'
  },
  {
    label: 'Start from only',
    value: '$48',
    desc: 'Refundable Upon First Payout'
  }
]
</script>

<style lang="scss" scoped>
.challenge-stats {
  position: relative;
  z-index: 10;
  padding: 0 16px;

  // margin-top: -135px;
  // margin-top: -38px;
  margin-top: -32px;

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
        font-size: 16px;
        line-height: 20px;
        margin-bottom: 4px;
      }

      .value {
        color: $primary-color;
        font-family: $font-family-bold;
        font-size: 16px;
        line-height: 18px;
      }

      .desc {
        color: #0a7f96;
        font-size: 12px;
        margin-top: 4px;
        line-height: 15px;
        font-style: normal;
      }
    }
  }
}
</style>
