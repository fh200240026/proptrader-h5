<template>
  <div class="account-intro">
    <h2 class="title">{{ t('ACCOUNT_INTRO.TITLE') }}</h2>

    <!-- Free Trial 卡片 -->
    <div v-if="showFree" class="intro-card challenge" v-pseudo-class="'gradient-border-1_1'">
      <div class="header">
        <h3>No payment required</h3>
        <p>No pay, All Free</p>
      </div>

      <div class="content">
        <div class="amount">Earn profit by completing within 30 days!</div>

        <div class="features">
          <div v-for="(feature, index) in features.freeTrial" :key="index" class="feature-item">
            <el-icon class="check-icon">
              <Select />
            </el-icon>
            <span>{{ feature }}</span>
          </div>
        </div>

        <van-button
          class="action-btn"
          type="primary"
          :loading="tryFreeLoading"
          :disabled="tryFreeLoading"
          @click="handleStartChallenge(1000)"
        >
          Start Free Challenge
        </van-button>
      </div>
    </div>

    <!-- Prop Trader Challenge 卡片 -->
    <div class="intro-card challenge">
      <div class="header">
        <h3>{{ t('ACCOUNT_INTRO.CHALLENGE.TITLE') }}</h3>
        <p>{{ t('ACCOUNT_INTRO.CHALLENGE.DESCRIPTION') }}</p>
      </div>

      <div class="content">
        <div class="amount">{{ t('ACCOUNT_INTRO.CHALLENGE.AMOUNT') }}</div>

        <div class="features">
          <div v-for="(feature, index) in features.challenge" :key="index" class="feature-item">
            <el-icon class="check-icon">
              <Select />
            </el-icon>
            <span>{{ feature }}</span>
          </div>
        </div>

        <van-button
          class="action-btn"
          type="primary"
          :loading="startChallengeLoading"
          :disabled="startChallengeLoading"
          @click="handleStartChallenge(2000)"
        >
          {{ t('ACCOUNT_INTRO.CHALLENGE.BUTTON') }}
        </van-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { Select } from '@element-plus/icons-vue'
import { ROUTES } from '@/constants/routes'
import { storeToRefs } from 'pinia'
import { useHomeNewStore } from '@/stores/home-new'
import { useAccountListV2Store } from '@/stores/account-list-v2'

const { t } = useI18n()

const router = useRouter()
const startChallengeLoading = ref(false)
const tryFreeLoading = ref(false)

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
const handleStartChallenge = async balance => {
  if (startChallengeLoading.value) return
  try {
    startChallengeLoading.value = true
    await router.push({ name: ROUTES.ADD_CHALLENGE, query: { balance } })
  } finally {
    startChallengeLoading.value = false
  }
}

// 处理免费试用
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
  padding: 0 20px 9px;
  font-family: $font-family-sf-ui-display;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
  }

  .title {
    margin: 0 0 16px;
    color: #fff;
    font-size: 18px;

    // font-family: $font-family-bold;
    font-weight: bold;
    line-height: 21px;
  }

  .intro-card {
    margin-bottom: 16px;
    border-radius: 12px;
    overflow: hidden;
    padding: 4px;

    &.challenge {
      background: #fff;

      .header {
        // background: linear-gradient(90deg, #ffb547 0%, #ff7a48 100%);
        // width: 327px;
        width: 100%;
        height: 85px;
        padding: 16px;
        background: linear-gradient(180deg, $primary-color 0%, #6daaff 50%, #8dc5ff 100%);
        border-radius: 12px 12px 0 0;

        h3 {
          font-size: 15px;

          // font-family: $font-family-bold;
          font-weight: bold;
          line-height: 17px;
        }

        p {
          font-size: 12px;
          line-height: 14px;
        }
      }

      .content {
        padding: 0 10px;
        color: $text-black-1;

        .amount {
          margin: 16px 0;
          font-size: 12px;

          // font-family: $font-family-bold;
          font-weight: bold;
          border-radius: 10px;
          border: 0.5px solid $text-gray-1;
          line-height: 16px;
        }
      }
    }

    &.trial {
      position: relative;

      // border: 1px solid rgb(255 255 255 / 10%);

      // &::before {
      //   position: absolute;
      //   inset: 0;
      //   padding: 1px;
      //   border-radius: 30px;
      //   content: '';
      //   background: linear-gradient(153deg, rgb(246 230 229 / 100%), rgb(241 91 68 / 100%));
      //   mask:
      //     linear-gradient(#fff 0 0) content-box,
      //     linear-gradient(#fff 0 0);
      //   mask-composite: xor;
      //   mask-composite: exclude;
      // }

      .header {
        width: 327px;
        height: 71px;
        padding: 16px;
        background: rgb(255 252 252 / 8%);
        border-radius: 29px 29px 0 0;

        h3 {
          font-size: 15px;

          // font-family: $font-family-bold;
          font-weight: bold;
          line-height: 17px;
        }

        p {
          font-size: 12px;
          line-height: 14px;
        }
      }

      .content {
        padding: 0 10px;
        color: #fff;

        .amount {
          margin: 16px 0;
          font-size: 12px;

          // font-family: $font-family-bold;
          font-weight: bold;
          border-radius: 15px;
          border: 0.5px solid $text-gray-1;
          line-height: 16px;
        }

        .action-btn {
          background: $bg-white-1;
          color: $primary-color;
        }
      }
    }

    .header {
      text-align: center;

      h3 {
        margin: 0 0 8px;
        color: #fff;
        font-size: 20px;

        // font-family: $font-family-bold;
        font-weight: bold;
        line-height: 24px;
      }

      p {
        margin: 0;
        color: #fff;
        font-size: 14px;
        line-height: 17px;
      }
    }

    .content {
      .amount {
        padding: 12px;
        font-size: 16px;

        // font-family: $font-family-bold;
        font-weight: bold;
        text-align: center;
        margin-bottom: 20px;
        border-radius: 10px;
        line-height: 19px;
      }

      .features {
        margin-bottom: 20px;

        .feature-item {
          display: flex;
          align-items: start;
          margin-bottom: 16px;

          &:last-child {
            margin-bottom: 0;
          }

          .check-icon {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 18px;
            height: 18px;
            color: #fff;
            font-size: 14px;
            margin-right: 8px;
            background-color: $primary-color;
            border-radius: 4px;
            flex-shrink: 0;
          }

          span {
            font-size: 13px;
            line-height: 18px;
          }
        }
      }

      .action-btn {
        width: 100%;
        height: 40px;
        font-size: 14px;

        // font-family: $font-family-bold;
        font-weight: bold;
        margin-bottom: 16px;
        line-height: 17px;
        border-radius: 10px;
      }
    }
  }
}
</style>
