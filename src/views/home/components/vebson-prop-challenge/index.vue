<template>
  <div class="vebson-prop-challenge">
    <div class="header">
      <h2>{{ TEXTS.ACCOUNT.TITLE }}</h2>
      <div class="subtitle">{{ TEXTS.ACCOUNT.TRADING_CONDITIONS }}</div>
    </div>
    <balance-options
      :options="tradingData.options"
      :selected-value="selectedBalance"
      @select="handleBalanceSelect"
    />
    <trading-conditions :sections="currentConditions" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { TEXTS } from '@/constants/texts'
import { getTradingConditionsDataApi } from '@/server/api/trading-conditions'
import BalanceOptions from './BalanceOptions.vue'
import TradingConditions from './TradingConditions.vue'

const tradingData = ref({
  options: [],
  conditionsMap: {}
})
const selectedBalance = ref('5000')

const currentConditions = computed(() => {
  const conditions = tradingData.value.conditionsMap[selectedBalance.value]
  if (!conditions) {
    return [
      {
        type: 'fees',
        title: TEXTS.ACCOUNT.FEES,
        items: []
      }
    ]
  }

  return [
    {
      type: 'fees',
      title: TEXTS.ACCOUNT.FEES,
      items: conditions.fees || []
    },
    {
      type: 'profit_target',
      title: TEXTS.ACCOUNT.PROFIT_TARGET,
      items: conditions.profitTarget || []
    },
    {
      type: 'max_daily_loss',
      title: TEXTS.ACCOUNT.MAX_DAILY_LOSS,
      items: conditions.maxDailyLoss || []
    }
  ]
})

const handleBalanceSelect = value => {
  selectedBalance.value = value
}

onMounted(async () => {
  const data = await getTradingConditionsDataApi()
  tradingData.value = data
})
</script>

<style lang="scss" scoped>
.vebson-prop-challenge {
  padding: 20px 10px;
  background: rgb(255 252 252 / 8%);
  border-radius: 30px;
  margin: 0 25px;

  .header {
    margin-bottom: 20px;

    h2 {
      font-size: 18px;
      font-weight: bold;
      color: #fff;
      margin: 0 0 8px;
    }

    .subtitle {
      font-size: 14px;
      color: #8f959e;
    }
  }
}
</style>
