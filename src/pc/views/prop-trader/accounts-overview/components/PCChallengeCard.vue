<template>
  <div class="challenge-card-container">
    <el-card v-if="showFree" class="challenge-card" shadow="hover">
      <div class="card-header">
        <div class="icon-container">
          <el-icon :size="40"><Flag /></el-icon>
        </div>
        <h2 class="card-title">No payment required</h2>
        <div class="card-tag">No pay, All Free</div>
        <p class="card-description">Earn profit by completing within 30 days!</p>
      </div>

      <div class="card-content">
        <div class="feature-list">
          <div v-for="(feature, index) in features.freeTrial" :key="index" class="feature-item">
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
          @click="handleStartChallenge(1000)"
        >
          Start Free Challenge
        </el-button>
      </div>
    </el-card>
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
          @click="handleStartChallenge(2000)"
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
import { storeToRefs } from 'pinia'
import { useHomeNewStore } from '@/stores/home-new'
import { useAccountListV2Store } from '@/stores/account-list-v2'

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
  ],
  freeTrial: [
    'Claim your free $1,000 challenge account',
    'Complete all challenge steps',
    'Request payout'
  ]
}))

const homeNewStore = useHomeNewStore()
const { homeData } = storeToRefs(homeNewStore)
const accountListV2Store = useAccountListV2Store()
const { accountListV2Data } = storeToRefs(accountListV2Store)
// 是否展示free
const showFree = computed(() => {
  return (
    homeData.value?.banners?.some(item => item.id === '1928326217374760961') &&
    !accountListV2Data.value?.length
  )
})

// 处理开始挑战
const handleStartChallenge = balance => {
  emit('start-challenge', balance)
}
</script>

<style lang="scss" scoped>
@use 'sass:color';

.challenge-card-container {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  width: 100%;
  gap: 20px;
}

.challenge-card {
  width: 50%;
  max-width: 500px;
  min-width: 450px;
  border: none;
  border-radius: 4px;
  box-shadow: 0 4px 12px rgb(255 255 255 / 10%);
  overflow: hidden;
  background-color: $bg-dark-13;
  position: relative;
  padding-bottom: 80px;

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
      min-height: 42px;
      font-weight: bold;
      margin-bottom: 15px;
      max-width: 400px;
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
    width: 100%;
    display: flex;
    justify-content: center;
    padding-bottom: 40px;
    position: absolute;
    bottom: 0;

    .action-btn {
      height: 40px;
      padding: 0 24px;
      color: #fff;
      font-weight: bold;
      background-color: $primary-color-home;
      border-color: $primary-color-home;
      white-space: nowrap;
      &.free-btn {
        background-color: transparent;
        border-color: #fff;
        color: #fff;

        &:hover,
        &:focus {
          background-color: #fff;
          color: $primary-color-pc;
          border-color: $primary-color-pc;
        }
      }

      &:hover,
      &:focus {
        background-color: color.adjust($primary-color-home, $lightness: -10%);
        border-color: color.adjust($primary-color-home, $lightness: -10%);
      }
    }
  }
}
</style>
