<template>
  <div class="leaderboard-header">
    <div class="header-container">
      <div class="title-wrapper">
        <span class="title-icon">🏆</span>
        <h1 class="header-title">Leaderboard</h1>
      </div>
      <p class="header-description">
        Overview of currently most profitable active Prop Trader Accounts.
      </p>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

defineOptions({
  name: 'LeaderboardHeader'
})
</script>

<style lang="scss" scoped>
.leaderboard-header {
  margin-bottom: 24px;
}

.header-container {
  padding: 24px;
  background-color: #fff;
  border: 1px solid #ebeef5;
  border-radius: 8px;

  .title-wrapper {
    display: flex;
    align-items: center;
    gap: 12px;
    padding-bottom: 20px;
    margin-bottom: 20px;
    border-bottom: 1px solid #ebeef5;

    .title-icon {
      font-size: 24px;
      line-height: 1;
    }

    .header-title {
      margin: 0;
      color: #333;
      font-size: 20px;
      font-weight: 600;
      line-height: 1;
    }
  }

  .header-description {
    margin: 0;
    color: #666;
    font-size: 14px;
  }
}
</style>
