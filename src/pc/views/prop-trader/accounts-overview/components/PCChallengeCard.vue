<template>
  <div class="challenge-card-container">
    <!-- Free Challenge Card -->
    <div v-if="showFree" class="challenge-card free-challenge">
      <img :src="freeChallengeBg" alt="Free Challenge" class="card-bg" />
      <div class="card-top">
        <div class="ribbon-text">{{ t('ACCOUNT_INTRO.FREE_CHALLENGE.RIBBON') }}</div>
      </div>
      <div class="card-content">
        <div class="card-header">
          <h2 class="card-title">{{ t('ACCOUNT_INTRO.FREE_CHALLENGE.TITLE') }}</h2>
          <p class="card-description">{{ t('ACCOUNT_INTRO.FREE_CHALLENGE.DESCRIPTION') }}</p>
        </div>
        <div class="card-footer">
          <el-button
            class="action-btn free-challenge-btn"
            :loading="loading"
            @click="handleStartChallenge(1000)"
          >
            {{ t('ACCOUNT_INTRO.FREE_CHALLENGE.BUTTON') }}
          </el-button>
        </div>
        <!-- <div class="divider" /> -->
        <div class="feature-list">
          <div v-for="(feature, index) in features.freeTrial" :key="index" class="feature-item">
            <div class="feature-icon">
              <!-- <el-icon :size="14"><Check /></el-icon> -->
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
              >
                <g clip-path="url(#clip0_2215_24079)">
                  <circle cx="7" cy="7" r="6" fill="#243047" stroke="#4E6CAA" />
                  <path
                    d="M4 7L6 9L10 5"
                    stroke="#4E6CAA"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_2215_24079">
                    <rect width="14" height="14" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </div>
            <span>{{ feature }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Prop Trader Challenge Card -->
    <div class="challenge-card prop-trader-challenge">
      <img :src="propTraderChallengeBg" alt="Prop Trader Challenge" class="card-bg" />
      <div class="card-top">
        <div class="ribbon-text">{{ t('ACCOUNT_INTRO.PROP_TRADER_CHALLENGE.RIBBON') }}</div>
      </div>
      <div class="card-content">
        <div class="card-header">
          <h2 class="card-title">{{ t('ACCOUNT_INTRO.PROP_TRADER_CHALLENGE.TITLE') }}</h2>
          <p class="card-description">{{ t('ACCOUNT_INTRO.PROP_TRADER_CHALLENGE.DESCRIPTION') }}</p>
        </div>
        <div class="card-footer">
          <el-button
            class="action-btn prop-trader-challenge-btn"
            :loading="loading"
            @click="handleStartChallenge(2000)"
          >
            {{ t('ACCOUNT_INTRO.PROP_TRADER_CHALLENGE.BUTTON') }}
          </el-button>
        </div>
        <!-- <div class="divider" /> -->
        <div class="feature-list">
          <div v-for="(feature, index) in features.challenge" :key="index" class="feature-item">
            <div class="feature-icon">
              <!-- <el-icon :size="14"><Check /></el-icon> -->
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
              >
                <g clip-path="url(#clip0_2215_24079)">
                  <circle cx="7" cy="7" r="6" fill="#243047" stroke="#4E6CAA" />
                  <path
                    d="M4 7L6 9L10 5"
                    stroke="#4E6CAA"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_2215_24079">
                    <rect width="14" height="14" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </div>
            <span>{{ feature }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Check } from '@element-plus/icons-vue'
import { storeToRefs } from 'pinia'
import { useHomeNewStore } from '@/stores/home-new'
import { useAccountListV2Store } from '@/stores/account-list-v2'
import { POPUP_NAMES } from '@/constants/enums'
import { trackType6 } from '@/server/api/save-event-tracking-log'

import freeChallengeBg from '@/assets/images/home/intro/intro-card-free-challenge.png'
import propTraderChallengeBg from '@/assets/images/home/intro/intro-card-prop-trader-challenge.png'
import vLogo from '@/assets/images/logo/logo-v-white.png'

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
    t('ACCOUNT_INTRO.PROP_TRADER_CHALLENGE.FEATURES.FEATURE1'),
    t('ACCOUNT_INTRO.PROP_TRADER_CHALLENGE.FEATURES.FEATURE2'),
    t('ACCOUNT_INTRO.PROP_TRADER_CHALLENGE.FEATURES.FEATURE3'),
    t('ACCOUNT_INTRO.PROP_TRADER_CHALLENGE.FEATURES.FEATURE4')
  ],
  freeTrial: [
    t('ACCOUNT_INTRO.FREE_CHALLENGE.FEATURES.FEATURE1'),
    t('ACCOUNT_INTRO.FREE_CHALLENGE.FEATURES.FEATURE2'),
    t('ACCOUNT_INTRO.FREE_CHALLENGE.FEATURES.FEATURE3')
  ]
}))

const homeNewStore = useHomeNewStore()
const accountListV2Store = useAccountListV2Store()
const { accountListV2Data } = storeToRefs(accountListV2Store)

// 默认为 false，不依赖缓存值
const showFree = ref(false)

onMounted(async () => {
  try {
    // 强制调用接口获取最新数据，不使用缓存
    const data = await homeNewStore.refreshHomeData()
    // 根据接口返回的数据来设置显示状态
    const isFirst1000 = data?.popUps?.includes(POPUP_NAMES.FIRST_1000) || false
    showFree.value = isFirst1000
  } catch (error) {
    console.error('Failed to fetch home data:', error)
    showFree.value = false
  }
})

// 处理开始挑战
const handleStartChallenge = balance => {
  // 根据balance区分free challenge和普通challenge
  if (balance === 1000) {
    // 1000余额对应free challenge
    trackType6._trackAccountsFree()
  } else {
    // 其他余额对应普通start challenge
    trackType6._trackAccountsStart()
  }

  emit('start-challenge', balance)
}
</script>

<style lang="scss" scoped>
.challenge-card-container {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 30px;
  width: 100%;
  padding: 10px 0;
  font-family: Poppins;

  * {
    font-family: Poppins;
  }
}

.challenge-card {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 460px;
  height: 595px;
  color: #fff;
  max-width: 550px;
  min-width: 450px;
  overflow: hidden;

  &.free-challenge {
    .action-btn.free-challenge-btn {
      position: relative;
      background: $primary-color;
      border: 0;
      box-shadow: 0 6px 18px rgb(59 116 255 / 35%);
      overflow: hidden;

      &::after {
        content: '';
        position: absolute;
        right: 114.772px;
        bottom: -146.454px;
        width: 150.454px;
        height: 150.454px;
        background: #fff;
        filter: blur(21.15px);
      }

      &:hover {
        opacity: 0.8;
      }
    }

    .card-title {
      background: linear-gradient(91deg, #fff 0%, #c1d5ff 30%, #fff 60%);
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }

  &.prop-trader-challenge {
    .action-btn.prop-trader-challenge-btn {
      border-radius: 10px;
      border: 1px solid #bed4ff;
      background: #0e1117;
      box-shadow: 0 0 10.4px 0 #3b75ec inset;

      &:hover {
        background: rgb(255 255 255 / 10%);
      }
    }
  }

  .card-bg {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .card-top {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 36px;

    .ribbon-text {
      font-size: 16px;
      font-weight: 400;
      text-align: center;
      font-style: normal;
      line-height: normal;
    }
  }

  .card-content {
    position: absolute;
    top: 110px;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    height: 100%;
    padding: 40px;
  }

  .card-header {
    width: 100%;
    text-align: left;

    .logo {
      width: 60px;
      height: 60px;
      margin-bottom: 18px;
    }

    .card-title {
      color: #fff;
      font-family: Poppins;
      font-size: 32px;
      font-weight: 700;
      font-style: normal;
      line-height: normal;
    }

    .card-description {
      margin: 0;
      color: $primary-light-blue;
      font-family: Poppins;
      font-size: 13px;
      font-weight: 400;
      max-width: 380px;
      font-style: normal;
      line-height: normal;
    }
  }

  .card-footer {
    position: absolute;
    top: 140px;
    display: flex;
    justify-content: center;
    width: 100%;
    margin: 0 auto;

    .action-btn {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 380px;
      height: 48px;
      padding: 10px 40px;
      background: $primary-color;
      color: #fff;
      font-size: 16px;
      font-weight: 400;
      text-align: center;
      cursor: pointer;
      transition: background-color 0.3s;
      gap: 10px;
      border-radius: 10px;
      border: 1px solid rgb(255 255 255 / 32%);
      font-style: normal;
      line-height: normal;
    }
  }

  .divider {
    width: 100%;
    height: 1px;
    margin: 16px 0 12px;
    background: linear-gradient(
      90deg,
      rgb(255 255 255 / 0%) 0%,
      rgb(255 255 255 / 20%) 50%,
      rgb(255 255 255 / 0%) 100%
    );
  }

  .feature-list {
    position: absolute;
    top: 240px;
    left: 0;
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 16px;
    padding: 0 40px;
  }

  .feature-item {
    display: flex;
    color: $primary-light-blue;
    font-size: 14px;
    font-weight: 400;
    font-style: normal;
    line-height: normal;

    .feature-icon {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 14px;
      height: 14px;
      margin: 3px 6px 0 0;
    }
  }
}
</style>
