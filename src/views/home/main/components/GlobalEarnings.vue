<template>
  <div class="global-earnings">
    <h2 class="section-title">{{ t('HOME.GLOBAL_EARNINGS.TITLE') }}</h2>
    <div class="earnings-wrapper">
      <div
        class="earnings-container"
        v-optional-scroll="{
          speed: 15,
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
              <div class="vebson-logo">
                <img src="@/assets/images/logo/logo_white.png" alt="Vebson" />
              </div>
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
  margin-top: 0;
  padding: 52px 0 20px;
  overflow: hidden;
  margin-left: auto;
  margin-right: auto;

  // background-color: red;

  &::before {
    position: absolute;
    top: -100px;
    left: 50%;
    transform: translateX(-50%);
    z-index: -1;
    width: 354px;
    height: 320px;
    content: '';
    background-image: url('@/assets/images/home/home-background-global@2x.png');
    background-size: 100% 100%;
    background-position: top center;
    background-repeat: no-repeat;
  }

  .section-title {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 30px 0 24px;
    padding: 10px 0;
    color: #fff;
    font-family: $font-family-sf;
    font-size: 22px;
    font-weight: 800;
    text-align: center;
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
    gap: 12px;
    height: 100%;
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
    flex: 0 0 130px;
    width: 130px;
    height: 65px;
    background: linear-gradient(
      119deg,
      rgb(13 35 50 / 80%) 4%,
      rgb(34 85 99 / 80%) 46%,
      rgb(14 42 56 / 80%) 97%
    );

    // background: url('@/assets/images/home/home-earning-card@2x.png');
    background-size: 100% 100%;
    background-position: center;
    background-repeat: no-repeat;
    border-radius: 4px;
    overflow: hidden;
    box-sizing: border-box;
    border: 0.5px solid #527d96;
    transition: all 0.3s ease;

    .card-content {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: start;
      height: 100%;
      padding: 16px 12px;
    }

    .payout-label {
      background: linear-gradient(181deg, #fbff6f 14%, #73d00f 106%);
      -webkit-text-fill-color: transparent;
      background-clip: text;
      font-family: $font-family-sf;
      font-size: 9px;
      font-weight: 300;
      margin-bottom: 8px;
    }

    .amount {
      color: #fff;
      font-family: $font-family-sf;
      font-size: 14px;
      font-weight: 800;
      margin-bottom: 12px;
    }

    .trader-info {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 8px;

      .flag-icon {
        display: inline-block;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
        overflow: hidden;
        background-origin: content-box;
        padding: 1px;
        background-color: #fff;
        box-sizing: border-box;
      }

      .name {
        color: #fff;
        font-family: $font-family-sf;
        font-size: 14px;
        font-weight: 500;
      }
    }

    .vebson-logo {
      position: absolute;
      bottom: 12px;
      left: 50%;
      transform: translateX(-50%);
      width: 32px;
      height: 32px;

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
