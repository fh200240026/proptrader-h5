<template>
  <div class="leaderboard-header">
    <div class="header-content">
      <h1 class="header-title">🏆 Leaderboard</h1>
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
  margin-bottom: 40px;

  .header-content {
    .header-title {
      margin: 0 0 16px;
      color: #e35728;
      font-family: $font-family-sf-ui-display;
      font-size: 48px;
      font-weight: 700;
      line-height: 1.2;
    }

    .header-description {
      margin: 0;
      color: #666;
      font-size: 18px;
      font-weight: 400;
      line-height: 1.5;
      max-width: 600px;
    }
  }
}
</style>
