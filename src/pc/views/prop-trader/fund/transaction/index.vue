<template>
  <div class="page-container">
    <el-tabs v-model="type" class="demo-tabs">
      <el-tab-pane
        :label="$t('PC.PROP_TRADER.FUND.TRANSACTION.total_deposit')"
        name="deposit"
      ></el-tab-pane>
      <el-tab-pane
        :label="$t('PC.PROP_TRADER.FUND.TRANSACTION.total_withdraw')"
        name="withdraw"
      ></el-tab-pane>
    </el-tabs>
    <DepositItem v-if="type === 'deposit'" />
    <WithdrawItem v-if="type === 'withdraw'" />
  </div>
</template>

<script setup>
import DepositItem from './Deposit.vue'
import WithdrawItem from './Withdraw.vue'
const type = ref('deposit')
</script>

<style lang="scss" scoped>
.page-container {
  padding: 30px;
  .page-title {
    display: flex;
    align-items: center;
    margin-bottom: 16px;
  }
}
</style>
