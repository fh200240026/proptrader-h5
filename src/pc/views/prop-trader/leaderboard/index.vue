<template>
  <div class="prop-trader-leaderboard">
    <div class="leaderboard-content">
      <LeaderboardHeader />
      <LeaderboardTable />
    </div>
  </div>
</template>

<script setup>
import LeaderboardHeader from './components/LeaderboardHeader.vue'
import LeaderboardTable from './components/LeaderboardTable.vue'

import { useI18n } from 'vue-i18n'
import { onMounted } from 'vue'
import { useAccountPriceStore } from '@/stores/account-price'
import { useLeaderboardStore } from '@/stores/leaderboard'

const { t } = useI18n()

const accountPriceStore = useAccountPriceStore()
const leaderboardStore = useLeaderboardStore()

defineOptions({
  name: 'PropTraderLeaderboardPC'
})

// 确保数据初始化
onMounted(async () => {
  // 这些调用在子组件中也会执行，但在主页面确保一次性加载
  if (!accountPriceStore.accountPriceData?.options?.length) {
    await accountPriceStore.refreshAccountPriceData()
  }
  if (!leaderboardStore.leaderboardData?.length) {
    await leaderboardStore.fetchLeaderboardData()
  }
})
</script>

<style lang="scss" scoped>
.prop-trader-leaderboard {
  width: 100%;
  height: 100%;
  background-color: #f5f5f5;
  overflow: auto;

  .leaderboard-content {
    margin: 0 auto;
    padding: 32px 40px 40px;
  }
}
</style>
