<template>
  <div class="account-intro">
    <div class="challenge-card-container">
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
            <van-button
              class="action-btn free-challenge-btn"
              type="primary"
              :loading="tryFreeLoading"
              :disabled="tryFreeLoading"
              @click="handleStartChallenge(1000)"
            >
              {{ t('ACCOUNT_INTRO.FREE_CHALLENGE.BUTTON') }}
            </van-button>
          </div>
          <div class="feature-list">
            <div v-for="(feature, index) in features.freeTrial" :key="index" class="feature-item">
              <div class="feature-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                >
                  <g clip-path="url(#clip0_mobile_free)">
                    <circle cx="7" cy="7" r="6" fill="#243047" stroke="#4E6CAA" />
                    <path
                      d="M4 7L6 9L10 5"
                      stroke="#4E6CAA"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_mobile_free">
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

      <div class="challenge-card prop-trader-challenge">
        <img :src="propTraderChallengeBg" alt="Prop Trader Challenge" class="card-bg" />
        <div class="card-top">
          <div class="ribbon-text">{{ t('ACCOUNT_INTRO.PROP_TRADER_CHALLENGE.RIBBON') }}</div>
        </div>
        <div class="card-content">
          <div class="card-header">
            <h2 class="card-title">{{ t('ACCOUNT_INTRO.PROP_TRADER_CHALLENGE.TITLE') }}</h2>
            <p class="card-description">
              {{ t('ACCOUNT_INTRO.PROP_TRADER_CHALLENGE.DESCRIPTION') }}
            </p>
          </div>
          <div class="card-footer">
            <van-button
              class="action-btn prop-trader-challenge-btn"
              :loading="startChallengeLoading"
              :disabled="startChallengeLoading"
              @click="handleStartChallenge(2000)"
            >
              {{ t('ACCOUNT_INTRO.PROP_TRADER_CHALLENGE.BUTTON') }}
            </van-button>
          </div>
          <div class="feature-list">
            <div v-for="(feature, index) in features.challenge" :key="index" class="feature-item">
              <div class="feature-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                >
                  <g clip-path="url(#clip0_pc_challenge)">
                    <circle cx="7" cy="7" r="6" fill="#243047" stroke="#4E6CAA" />
                    <path
                      d="M4 7L6 9L10 5"
                      stroke="#4E6CAA"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_pc_challenge">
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
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ROUTES } from '@/constants/routes'
import { useHomeNewStore } from '@/stores/home-new'
import { POPUP_NAMES } from '@/constants/enums'

import freeChallengeBg from '@/assets/images/home/intro/intro-card-free-challenge_mobile.png'
import propTraderChallengeBg from '@/assets/images/home/intro/intro-card-prop-trader-challenge_mobile.png'

const { t } = useI18n()

const router = useRouter()
const startChallengeLoading = ref(false)
const tryFreeLoading = ref(false)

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
const showFree = ref(false)

onMounted(async () => {
  try {
    const data = await homeNewStore.refreshHomeData()
    showFree.value = data?.popUps?.includes(POPUP_NAMES.FIRST_1000) || false
  } catch (error) {
    console.error('Failed to fetch home data:', error)
    showFree.value = false
  }
})

const handleStartChallenge = async balance => {
  if (startChallengeLoading.value) return
  try {
    startChallengeLoading.value = true
    await router.push({ name: ROUTES.ADD_CHALLENGE, query: { balance } })
  } finally {
    startChallengeLoading.value = false
  }
}

const handleTryFree = async () => {
  if (tryFreeLoading.value) return
  try {
    tryFreeLoading.value = true
    await router.push({ name: ROUTES.FREE_TRIAL })
  } finally {
    tryFreeLoading.value = false
  }
}
</script>

<style lang="scss" scoped>
.account-intro {
  padding: 0 16px 24px;
  font-family: Poppins;

  * {
    font-family: Poppins;
  }
}

.challenge-card-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
}

.challenge-card {
  position: relative;
  width: 347px;
  aspect-ratio: 347 / 516;
  height: auto;
  color: #fff;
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
        right: 83px;
        bottom: -106px;
        width: 109px;
        height: 109px;
        background: #fff;
        filter: blur(15px);
      }

      &:hover,
      &:focus {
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
      background: #0e1117;
      color: #fff;
      border-radius: 10px;
      border: 1px solid #bed4ff;
      box-shadow: 0 0 10.4px 0 #3b75ec inset;
    }

    .card-footer {
      top: 130px;
    }

    .feature-list {
      top: 200px;
    }
  }

  .card-bg {
    position: absolute;
    inset: 0;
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
    height: 32px;

    .ribbon-text {
      font-size: 12px;
      font-weight: 400;
      text-align: center;
      font-style: normal;
      line-height: normal;
    }
  }

  .card-content {
    position: absolute;
    top: 120px;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    height: 100%;
    padding: 29px;
  }

  .card-header {
    width: 100%;
    text-align: left;

    .card-title {
      margin: 0;
      color: #fff;
      font-size: 25px;
      font-weight: 700;
      font-style: normal;
      line-height: normal;
    }

    .card-description {
      margin: 0;
      color: $primary-light-blue;
      font-size: 13px;
      font-weight: 400;
      max-width: 275px;
      font-style: normal;
      line-height: 120%;
    }
  }

  .card-footer {
    position: absolute;
    top: 100px;
    display: flex;
    justify-content: center;
    width: 100%;
    margin: 0 auto;

    .action-btn {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 275px;
      height: 35px;
      padding: 7px 29px;
      color: #fff;
      font-size: 12px;
      font-weight: 600;
      text-align: center;
      cursor: pointer;
      transition: background-color 0.3s;
      gap: 7px;
      border-radius: 7px;
      border: 1px solid rgb(255 255 255 / 32%);
      font-style: normal;
      line-height: normal;
    }
  }

  .feature-list {
    position: absolute;
    top: 170px;
    left: 0;
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 12px;
    padding: 0 29px;
  }

  .feature-item {
    display: flex;
    color: #9db6ff;
    color: $primary-light-blue;
    font-family: Poppins;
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
      margin: 4px 6px 0 0;
      flex-shrink: 0;

      svg {
        width: 14px;
        height: 14px;
      }
    }
  }
}
</style>
