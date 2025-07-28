<template>
  <div class="one-step-page">
    <TradingBanner title="1-Step Challenge" />
    <PlanSection
      :table-headers="tableHeaders"
      :table-data="tableData"
      :challenge-type="1"
      :loading="loading"
      :all-data="allData"
    />
    <TradingFaqSection :challenge-type="1" />
  </div>
</template>

<script setup>
import TradingBanner from '../components/TradingBanner.vue'
import PlanSection from '../components/PlanSection.vue'
import TradingFaqSection from '../components/TradingFaqSection.vue'
import { useTradingData } from '../composables/useTradingData.js'

defineOptions({
  name: 'OneStepChallenge'
})

// 使用组合函数获取 One-Step Challenge (challengeType: 1) 的数据
const { tableHeaders, tableData, loading, error, allData } = useTradingData(1)
</script>

<style lang="scss" scoped>
.one-step-page {
  color: #fff;
}
</style>
