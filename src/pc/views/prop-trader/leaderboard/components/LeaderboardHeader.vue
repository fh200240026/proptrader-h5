<template>
  <div class="leaderboard-header">
    <div class="header-container">
      <div class="title-wrapper">
        <span class="title-icon">🏆</span>
        <h1 class="header-title">{{ t('LEADERBOARD.TITLE') }}</h1>
      </div>
      <p class="header-description">{{ t('LEADERBOARD.DESCRIPTION') }}</p>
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
  background-color: $bg-dark-12;
  border: 1px solid $bg-dark-13;
  border-radius: 8px;

  .title-wrapper {
    display: flex;
    align-items: center;
    gap: 12px;
    padding-bottom: 20px;
    margin-bottom: 20px;
    border-bottom: 1px solid $bg-dark-13;

    .title-icon {
      font-size: 24px;
      line-height: 1;
    }

    .header-title {
      margin: 0;
      color: #fff;
      font-size: 20px;
      font-weight: 600;
      line-height: 1;
    }
  }

  .header-description {
    margin: 0;
    color: #fff;
    font-size: 14px;
  }
}
</style>
