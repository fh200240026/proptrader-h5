<template>
  <div class="vebson-prop-challenge-container">
    <div class="header">
      <h2>{{ TEXTS.ACCOUNT.TITLE }}</h2>
      <div class="subtitle">{{ TEXTS.ACCOUNT.TRADING_CONDITIONS }}</div>
    </div>
    <div class="vebson-prop-challenge" v-pseudo-class:before="'gradient-bg-header'">
      <div class="account-header">
        <h2>{{ TEXTS.ACCOUNT.ACCOUNT_BALANCE }}</h2>
      </div>
      <balance-options
        :options="accountPriceStore.accountPriceData.options"
        v-model:selectedValue="selectedBalance"
      />
      <trading-conditions
        v-if="currentConditions && currentConditions.length"
        :sections="currentConditions"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onActivated, nextTick } from 'vue'
import { TEXTS } from '@constants/texts'
import { useAccountPriceStore } from '@/stores/account-price'
import BalanceOptions from './BalanceOptions.vue'
import TradingConditions from './TradingConditions.vue'

const accountPriceStore = useAccountPriceStore()
console.log('accountPriceStore: ', accountPriceStore)
const selectedBalance = ref('')
let isFirstMount = true

const currentConditions = computed(() => {
  return accountPriceStore.accountPriceData.conditionsMap[selectedBalance.value] || []
})

const handleBalanceSelect = value => {
  selectedBalance.value = value
}

// 获取账户价格数据
const refreshAccountPriceData = async () => {
  await accountPriceStore.refreshAccountPriceData()
  // 设置初始选中值为第一个选项
  if (accountPriceStore.accountPriceData.options.length > 0) {
    selectedBalance.value = accountPriceStore.accountPriceData.options[0].value
  }
}

onMounted(async () => {
  console.log('VebsonPropChallenge onMounted - isFirstMount:', isFirstMount)
  if (isFirstMount) {
    await refreshAccountPriceData()
    isFirstMount = false
  }
})

onActivated(() => {
  console.log('VebsonPropChallenge onActivated - isFirstMount:', isFirstMount)
  // 只有非首次加载时才重新获取数据
  if (!isFirstMount) {
    // 使用 nextTick 确保在父组件数据获取完成后再执行
    nextTick(() => {
      refreshAccountPriceData()
    })
  }
})
</script>

<style lang="scss" scoped>
.vebson-prop-challenge-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  .header {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    margin: 0 0 15px;

    h2 {
      margin: 0 0 8px;
      color: #fff;
      font-family: $font-family-bold;
      font-size: 20px;
    }

    .subtitle {
      color: #fff;
      font-size: 16px;
    }
  }

  .vebson-prop-challenge {
    width: 335px;
    margin: 0 25px 25px;
    padding: 20px 10px 25px;
    background: $bg-dark-4;
    border-radius: 30px;

    // background: url('@images/pic_bg_account balance.png') 100% no-repeat;
    // background-size: 100% 100%;
  }

  .account-header {
    margin: 0 0 20px 16px;

    h2 {
      margin: 0 0 8px;
      color: #fff;
      font-family: $font-family-bold;
      font-size: 18px;
    }

    .subtitle {
      color: #8f959e;
      font-size: 14px;
    }
  }
}
</style>
