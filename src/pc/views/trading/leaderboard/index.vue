<template>
  <div class="pc-leaderboard-page">
    <Header />
    <div class="scroll-wrapper">
      <div class="scroll-content">
        <LeaderboardBanner />
        <LeaderboardTable />
        <Footer />
      </div>
    </div>
  </div>
</template>

<script setup>
import Header from '@/pc/components/common/Header.vue'
import Footer from '@/pc/components/common/Footer.vue'
import LeaderboardBanner from './components/LeaderboardBanner.vue'
import LeaderboardTable from './components/LeaderboardTable.vue'

import { useI18n } from 'vue-i18n'
import { onMounted } from 'vue'
import { useAccountPriceStore } from '@/stores/account-price'
import { useLeaderboardStore } from '@/stores/leaderboard'

const { t } = useI18n()

const accountPriceStore = useAccountPriceStore()
const leaderboardStore = useLeaderboardStore()

defineOptions({
  name: 'LeaderboardPC'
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
.pc-leaderboard-page {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100vh;
  background: linear-gradient(180deg, #003640 0%, #05414c 100%);
  overflow: hidden;
  font-family: $font-family-sf-ui-display;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
  }

  .scroll-wrapper {
    flex-grow: 1;
    overflow: hidden auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior-y: contain;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  .scroll-content {
    display: flex;
    flex-direction: column;
    min-height: 100%;
  }
}
</style>
