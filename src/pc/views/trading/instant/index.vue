<template>
  <div class="instant-page">
    <TradingBanner title="Instant Funding" />
    <PlanSection
      :table-headers="tableHeaders"
      :table-data="tableData"
      :challenge-type="3"
      :loading="loading"
      :all-data="allData"
    />
    <TradingFaqSection :challenge-type="3" />
  </div>
</template>

<script setup>
import TradingBanner from '../components/TradingBanner.vue'
import PlanSection from '../components/PlanSection.vue'
import TradingFaqSection from '../components/TradingFaqSection.vue'
import { useTradingData } from '../composables/useTradingData.js'

defineOptions({
  name: 'InstantFunding'
})

// 使用组合函数获取 Instant Funding (challengeType: 3) 的数据
const { tableHeaders, tableData, loading, error, allData } = useTradingData(3)
</script>

<style lang="scss" scoped>
.instant-page {
  color: #fff;
}
</style>
