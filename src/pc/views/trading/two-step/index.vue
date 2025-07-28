<template>
  <div class="two-step-page">
    <TradingBanner title="Two-Step Challenge" />
    <PlanSection
      :table-headers="tableHeaders"
      :table-data="tableData"
      :challenge-type="0"
      :loading="loading"
      :all-data="allData"
    />
    <TradingFaqSection :challenge-type="0" />
  </div>
</template>

<script setup>
import TradingBanner from '../components/TradingBanner.vue'
import PlanSection from '../components/PlanSection.vue'
import TradingFaqSection from '../components/TradingFaqSection.vue'
import { useTradingData } from '../composables/useTradingData.js'

defineOptions({
  name: 'TwoStepChallenge'
})

// 使用组合函数获取 Two-Step Challenge (challengeType: 0) 的数据
const { tableHeaders, tableData, loading, error, allData } = useTradingData(0)
</script>

<style lang="scss" scoped>
.two-step-page {
  color: #fff;
}
</style>
