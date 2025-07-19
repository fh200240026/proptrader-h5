<template>
  <div class="global-earnings">
    <h2 class="section-title">{{ t('HOME.GLOBAL_EARNINGS.TITLE') }}</h2>
    <div class="earnings-wrapper">
      <div
        class="earnings-container"
        v-optional-scroll="{
          enabled: true,
          speed: 8,
          direction: 'left',
          hover: true,
          inertia: {
            enabled: true,
            force: 0.1,
            threshold: 0.5
          },
          // infinite: true
          reset: {
            enabled: true,
            resetStartPauseTime: 1000,
            resetEndPauseTime: 1000
          }
        }"
      >
        <div v-show="payoutDataList.length > 0" class="earnings-list">
          <div v-for="(trader, index) in payoutDataList" :key="index" class="earning-card">
            <div class="card-content">
              <div class="payout-label">{{ t('HOME.GLOBAL_EARNINGS.PAYOUT_CERTIFICATE') }}</div>
              <div class="amount">${{ formatNumber(trader.payout) }}</div>
              <div class="trader-info">
                <span
                  v-if="trader.countryCode"
                  :class="['flag-icon', `flag-icon-${trader.countryCode.toLowerCase()}`]"
                ></span>
                <span class="name">{{ trader.name }}</span>
              </div>
              <!-- <div class="vebson-logo">
                <img src="@/assets/images/logo/logo-v-white.png" alt="Vebson" />
              </div> -->
            </div>
          </div>
        </div>
        <div v-if="payoutDataList.length === 0" class="earnings-list-empty"></div>
      </div>
    </div>

    <div class="button-wrapper">
      <StartChallengeButton />
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useHomeDataStore } from '@/stores/home-data'
import { ROUTES } from '@/constants/routes'
import StartChallengeButton from '@/views/home/main/components/StartChallengeButton.vue'

defineOptions({
  name: 'GlobalEarnings'
})

const { t } = useI18n()
const router = useRouter()
const homeDataStore = useHomeDataStore()

// 定义默认数据
const payoutDataList = ref([
  {
    name: 'Trader 1',
    countryCode: 'us',
    payout: 10000
  },
  {
    name: 'Trader 2',
    countryCode: 'gb',
    payout: 20000
  },
  {
    name: 'Trader 3',
    countryCode: 'jp',
    payout: 30000
  }
])

// 格式化数字为千分位
const formatNumber = num => {
  if (!num) return 'N/A'
  return num.toLocaleString()
}

// 监听payoutData数据变化
watch(
  () => homeDataStore.homeData?.payoutData,
  newPayoutData => {
    if (newPayoutData && newPayoutData.length > 0) {
      payoutDataList.value = newPayoutData
    }
  },
  { immediate: true, deep: true }
)
</script>

<style lang="scss" scoped>
.global-earnings {
  position: relative;
  margin-top: 30px;
  padding: 52px 0 20px;
  overflow: visible;
  margin-left: auto;
  margin-right: auto;

  // background-color: red;

  &::before {
    position: absolute;
    top: -95px;
    left: 50%;
    transform: translateX(-50%);
    z-index: -10;
    width: 354px;
    height: 320px;
    content: '';
    background-image: url('@/assets/images/home/home-background-global@2x.png');
    background-size: 100% 100%;
    background-position: top center;
    background-repeat: no-repeat;
  }

  &::after {
    position: absolute;
    bottom: 100px;
    left: 0;
    z-index: -1;
    width: 100%;
    height: 143px;
    content: '';

    // background: linear-gradient(180deg, #172542 22%, rgb(11 35 52 / 0%) 100%);

    background: linear-gradient(180deg, $bg-dark-1 22%, rgb(11 35 52 / 0%) 100%);
    filter: blur(20px);
  }

  .section-title {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 0 auto;
    padding: 10px 0;
    background: linear-gradient(91deg, #fff 0%, #93b7ff 51.88%, #fff 80.47%);
    font-family: $font-family-sf-ui-display;
    font-size: 30px;
    font-weight: bold;
    text-align: center;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    line-height: 32px;
    max-width: 70%;
  }

  .earnings-wrapper {
    position: relative;
    overflow: hidden;
  }

  .earnings-container {
    position: relative;
    width: 100%;
    overflow: hidden;
  }

  .earnings-list {
    display: flex;
    gap: 8px;
    height: 100%;
    padding: 0 8px;
  }

  /* 添加空状态样式 */
  .earnings-list-empty {
    display: flex;
    width: 100%;
    height: 100%;
    min-width: 130px;
  }

  .earning-card {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 0 0 auto;
    width: 130px;
    height: 65px;

    // background: $bg-dark-4;
    background: rgb(255 255 255 / 5%);
    border-radius: 4px;
    overflow: hidden;
    box-sizing: border-box;
    border: 1px solid rgb(255 255 255 / 10%);
    transition: all 0.3s ease;

    &::before {
      content: none;
    }

    .card-content {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: flex-start;
      width: 100%;
      height: 100%;
      padding: 10px 8px;
    }

    .payout-label {
      color: $text-gray-3;
      font-family: $font-family-sf-ui-display;
      font-size: 9px;
      font-weight: 300;
      margin-bottom: 8px;
    }

    .amount {
      color: $primary-color;
      font-family: $font-family-sf-ui-display;
      font-size: 14px;
      font-weight: 800;
      margin-bottom: 10px;
    }

    .trader-info {
      position: absolute;
      bottom: 5px;
      left: 8px;
      display: flex;
      align-items: center;
      gap: 2px;
      max-width: 80%;

      .flag-icon {
        display: inline-block;
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background-size: cover;
        overflow: hidden;
        box-sizing: border-box;
        border: 1px solid rgb(255 255 255 / 10%);
      }

      .name {
        color: #fff;
        font-family: $font-family-sf-ui-display;
        font-size: 9px;
        font-weight: 300;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    }

    .vebson-logo {
      position: absolute;
      right: 3px;
      bottom: 3px;
      width: 30px;
      height: 30px;

      img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
    }
  }

  .button-wrapper {
    position: relative;
    z-index: 1;
    display: flex;
    justify-content: center;
    margin-top: 28px;
    padding: 0 16px;
  }
}
</style>
