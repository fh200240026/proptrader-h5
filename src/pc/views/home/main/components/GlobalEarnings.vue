<template>
  <div class="global-earnings">
    <h2 class="section-title">{{ t('PC.HOME.GLOBAL_EARNINGS.TITLE') }}</h2>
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
import StartChallengeButton from './StartChallengeButton.vue'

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
  margin-top: 120px;
  padding: 52px 0 20px;
  overflow: visible;
  margin-left: auto;
  margin-right: auto;
  font-family: $font-family-sf-ui-display;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
  }

  mask-image: linear-gradient(90deg, transparent, #000 50%, transparent);

  // &::before {
  //   position: absolute;
  //   top: -265px;
  //   left: 50%;
  //   transform: translateX(-50%);
  //   z-index: -10;

  //   // width: 354px;
  //   // height: 320px;
  //   width: 808px;
  //   height: 730px;
  //   content: '';
  //   background-image: url('@/assets/images/home/home-background-global@2x.png');
  //   background-size: 100% 100%;
  //   background-position: top center;
  //   background-repeat: no-repeat;
  // }

  // &::after {
  //   position: absolute;
  //   bottom: 100px;
  //   left: 0;
  //   z-index: -1;
  //   width: 100%;
  //   height: 143px;
  //   content: '';
  //   background: linear-gradient(180deg, #033d47 22%, rgb(11 35 52 / 0%) 100%);
  //   filter: blur(20px);
  // }

  .section-title {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    max-width: 1214px;
    margin: 5px auto 80px;
    padding: 10px 0;
    color: #fff;
    font-size: 64px;
    font-weight: bold;
    text-align: center;
    line-height: 72px;
  }

  .earnings-wrapper {
    position: relative;
    overflow: visible;
    max-width: 1460px;
    margin: 0 auto 56px;

    // &::before {
    //   position: absolute;
    //   top: 0;
    //   left: -16px;
    //   z-index: 2;
    //   width: 32px;
    //   height: 125px;
    //   opacity: 1;
    //   background: linear-gradient(
    //     90deg,
    //     #064551 0%,
    //     rgb(6 69 81 / 80%) 50%,
    //     rgb(6 69 81 / 0%) 100%
    //   );
    //   content: '';
    //   pointer-events: none;
    // }

    // &::after {
    //   position: absolute;
    //   top: 0;
    //   right: -16px;
    //   z-index: 2;
    //   width: 32px;
    //   height: 125px;
    //   transform: rotate(180deg);
    //   opacity: 1;

    //   // backdrop-filter: blur(8px);
    //   background: linear-gradient(
    //     90deg,
    //     #064551 0%,
    //     rgb(6 69 81 / 80%) 50%,
    //     rgb(6 69 81 / 0%) 100%
    //   );
    //   content: '';
    //   pointer-events: none;
    // }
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
    width: 280px;
    height: 125px;
    background: linear-gradient(
      119deg,
      rgb(13 35 50 / 80%) 4%,
      rgb(34 85 99 / 80%) 46%,
      rgb(14 42 56 / 80%) 97%
    );
    border-radius: 4px;
    overflow: hidden;
    box-sizing: border-box;
    border: 0.5px solid #527d96;
    transition: all 0.3s ease;

    .card-content {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: flex-start;
      width: 100%;
      height: 100%;
      padding: 20px;
    }

    .payout-label {
      background: linear-gradient(181deg, #fbff6f 14%, #73d00f 106%);
      font-family: $font-family-sf-ui-display;
      font-size: 14px;
      font-weight: 300;
      line-height: 20px;
      margin-bottom: 20px;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .amount {
      color: #fff;
      font-family: $font-family-sf-ui-display;
      font-size: 30px;
      font-weight: bold;
      line-height: 10px;
      margin-bottom: 40px;
    }

    .trader-info {
      position: absolute;
      bottom: 20px;
      left: 20px;
      display: flex;
      align-items: center;
      gap: 2px;
      max-width: 80%;

      .flag-icon {
        display: inline-block;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background-size: cover;
        overflow: hidden;
        box-sizing: border-box;
      }

      .name {
        margin: 2px 0 0 8px;
        color: rgb(255 255 255 / 70%);
        font-family: $font-family-sf-ui-display;
        font-size: 16px;
        font-weight: normal;
        max-width: 200px;
        line-height: 14px;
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
