<template>
  <div class="leaderboard-header">
    <div class="header-container">
      <div class="header-top">
        <div class="title-wrapper">
          <span class="title-icon">🏆</span>
          <h1 class="header-title">{{ t('LEADERBOARD.TITLE') }}</h1>
        </div>
        <el-button size="default" class="start-challenge-btn" @click="handleStartChallenge">
          {{ t('BUTTONS.START_CHALLENGE') }}
        </el-button>
      </div>
      <p class="header-description">{{ t('LEADERBOARD.DESCRIPTION') }}</p>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'

const { t } = useI18n()
const router = useRouter()

// 处理开始挑战按钮点击
const handleStartChallenge = () => {
  router.push({ name: ROUTES.PC.ADD_CHALLENGE })
}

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

  .header-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 20px;
    margin-bottom: 20px;
    border-bottom: 1px solid $bg-dark-13;

    .title-wrapper {
      display: flex;
      align-items: center;
      gap: 12px;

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

    .start-challenge-btn {
      height: 40px;
      padding: 0 20px;
      color: #fff;
      font-weight: 600;
      border-radius: 8px;
      background-color: $primary-color-home;
      border: none;
      cursor: pointer;
      transition: background-color 0.3s ease;
    }
  }

  .header-description {
    margin: 0;
    color: #fff;
    font-size: 14px;
  }
}
</style>
