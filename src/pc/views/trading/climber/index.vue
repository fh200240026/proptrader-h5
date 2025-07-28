<template>
  <div class="climber-page">
    <TradingBanner title="Climber Challenge" />
    <PlanSection
      :table-headers="tableHeaders"
      :table-data="tableData"
      :challenge-type="4"
      :loading="loading"
      :all-data="allData"
    />
    <TradingFaqSection :challenge-type="4" />
  </div>
</template>

<script setup>
import TradingBanner from '../components/TradingBanner.vue'
import PlanSection from '../components/PlanSection.vue'
import TradingFaqSection from '../components/TradingFaqSection.vue'
import { useTradingData } from '../composables/useTradingData.js'

defineOptions({
  name: 'ClimberChallenge'
})

// 使用组合函数获取 Climber Challenge (challengeType: 4) 的数据
const { tableHeaders, tableData, loading, error, allData } = useTradingData(4)
</script>

<style lang="scss" scoped>
.climber-page {
  color: #fff;
}
</style>
