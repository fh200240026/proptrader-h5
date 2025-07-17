<template>
  <div class="challenge-card-container">
    <el-card class="challenge-card" shadow="hover">
      <div class="card-header">
        <div class="icon-container">
          <el-icon :size="40"><Flag /></el-icon>
        </div>
        <h2 class="card-title">{{ t('ACCOUNT_INTRO.CHALLENGE.TITLE') }}</h2>
        <div class="card-tag">{{ t('ACCOUNT_INTRO.CHALLENGE.AMOUNT') }}</div>
        <p class="card-description">{{ t('ACCOUNT_INTRO.CHALLENGE.DESCRIPTION') }}</p>
      </div>

      <div class="card-content">
        <div class="feature-list">
          <div v-for="(feature, index) in features.challenge" :key="index" class="feature-item">
            <div class="feature-icon">
              <el-icon :size="16" color="#fff"><Check /></el-icon>
            </div>
            <span>{{ feature }}</span>
          </div>
        </div>
      </div>

      <div class="card-footer">
        <el-button
          type="primary"
          class="action-btn"
          :loading="loading"
          @click="handleStartChallenge"
        >
          {{ t('ACCOUNT_INTRO.CHALLENGE.BUTTON') }}
        </el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Flag, Check } from '@element-plus/icons-vue'

const props = defineProps({
  loading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['start-challenge'])

const { t } = useI18n()

// 特性列表
const features = computed(() => ({
  challenge: [
    t('ACCOUNT_INTRO.CHALLENGE.FEATURES.FEATURE1'),
    t('ACCOUNT_INTRO.CHALLENGE.FEATURES.FEATURE2'),
    t('ACCOUNT_INTRO.CHALLENGE.FEATURES.FEATURE3'),
    t('ACCOUNT_INTRO.CHALLENGE.FEATURES.FEATURE4')
  ]
}))

// 处理开始挑战
const handleStartChallenge = () => {
  emit('start-challenge')
}
</script>

<style lang="scss" scoped>
@use 'sass:color';

.challenge-card-container {
  display: flex;
  justify-content: center;
  width: 100%;
}

.challenge-card {
  width: 50%;
  max-width: 800px;
  min-width: 500px;
  border: none;
  border-radius: 4px;
  box-shadow: 0 4px 12px rgb(255 255 255 / 10%);
  overflow: hidden;
  background-color: $bg-dark-13;

  :deep(.el-card__body) {
    padding: 0;
  }

  .card-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 40px 30px 20px;
    text-align: center;

    .icon-container {
      margin-bottom: 30px;
      color: $primary-color-home;
    }

    .card-title {
      margin: 0 0 10px;
      color: #fff;
      font-size: 40px;
      font-weight: bold;
      line-height: 60px;
    }

    .card-tag {
      padding: 0 16px;
      line-height: 26px;
      color: #fff;
      background-color: $primary-color-home;
      border-radius: 1000px;
      margin-bottom: 20px;
    }

    .card-description {
      color: #fff;
      font-size: 14px;
      font-weight: bold;
      margin-bottom: 15px;
      max-width: 600px;
    }
  }

  .card-content {
    padding: 0 30px 20px;

    .feature-list {
      width: 100%;
      padding: 20px;
      background-color: $bg-dark-13;
      margin-bottom: 30px;
      border-radius: 4px;
    }

    .feature-item {
      display: flex;
      align-items: center;
      margin-bottom: 10px;
      color: #fff;
      font-size: 14px;
      font-weight: 600;
      line-height: 30px;
      letter-spacing: 0;

      &:last-child {
        margin-bottom: 0;
      }

      .feature-icon {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 30px;
        height: 30px;
        margin-right: 20px;
        border-radius: 2px;
        background-color: $primary-color-home;
      }
    }
  }

  .card-footer {
    display: flex;
    justify-content: center;
    padding-bottom: 40px;

    .action-btn {
      height: 40px;
      padding: 0 24px;
      color: #fff;
      font-weight: bold;
      background-color: $primary-color-home;
      border-color: $primary-color-home;
      white-space: nowrap;

      &:hover,
      &:focus {
        background-color: color.adjust($primary-color-home, $lightness: -10%);
        border-color: color.adjust($primary-color-home, $lightness: -10%);
      }
    }
  }
}
</style>
