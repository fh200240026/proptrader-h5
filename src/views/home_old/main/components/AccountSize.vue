<template>
  <div class="account-size">
    <div class="title-wrapper">
      <div class="title-image"></div>
      <div class="title">{{ t('HOME.ACCOUNTSIZE.TITLE') }}</div>
    </div>
    <div class="content">
      <div class="tab-list">
        <div
          v-for="(item, index) in list"
          class="tab-item"
          :class="actived === index && 'active'"
          @click="actived = index"
        >
          {{ item }}
        </div>
      </div>
      <div style="position: relative; z-index: 1">
        <!-- <div class="con-title">{{ currentTitleText }}</div> -->
        <div class="con-desc">{{ currentDescText }}</div>
        <div v-loading="startChallengeLoading" class="con-btn" @click="handleStart()">
          {{ t('HOME.ACCOUNTSIZE.CHALLENGE_NOW') }}
        </div>
        <div v-if="actived !== 2" class="con-btn-list">
          <div class="btn-item" @click="handleStep()">
            {{ t('HOME.ACCOUNTSIZE.STEP') }}
          </div>
          <div class="btn-item" @click="handleTradingCondition()">
            {{ t('HOME.ACCOUNTSIZE.TRADING_CONDITION') }}
          </div>
        </div>
      </div>
    </div>
    <!-- <div v-if="showBtn" class="home-challenge-btn" @click="handleChallenge()">
      {{ t('HOME.ACCOUNTSIZE.CHALLENGE') }}
    </div> -->
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { useI18n } from 'vue-i18n'
import { computed, ref } from 'vue'
import { showToast } from 'vant'
import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'
import { saveProBurialPointLogApi } from '@/server/api/save-pro-burial-point-log'

const { t } = useI18n()

const props = defineProps({
  showBtn: {
    type: Boolean,
    default: true
  }
})

const router = useRouter()

const actived = ref(0)

const list = [
  t('HOME.ACCOUNTSIZE.CHALLENGE2'),
  t('HOME.ACCOUNTSIZE.CHALLENGE1'),
  t('HOME.ACCOUNTSIZE.FREE')
]

const titleList = [
  t('HOME.ACCOUNTSIZE.CHALLENGE2_TITLE'),
  t('HOME.ACCOUNTSIZE.CHALLENGE1_TITLE'),
  t('HOME.ACCOUNTSIZE.FREE_TITLE')
]
const descList = [
  t('HOME.ACCOUNTSIZE.DESC2'),
  t('HOME.ACCOUNTSIZE.DESC1'),
  t('HOME.ACCOUNTSIZE.DESC_FREE')
]

const currentTitleText = computed(() => list[actived.value])
const currentDescText = computed(() => descList[actived.value])

const startChallengeLoading = ref(false)

const handleTip = async () => {
  showToast({
    message: t('HOME.ACCOUNTSIZE.TOAST'),
    position: 'middle'
  })
}

const handleGo = async (name, query = {}) => {
  try {
    startChallengeLoading.value = true
    await router.push({ name, query })
  } finally {
    startChallengeLoading.value = false
  }
}

const handleStep = async () => {
  if (actived.value === 1) {
    // 埋点 - 1步产品介绍step按钮点击
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.ONE_STEP_STEP_BUTTON,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.ONE_STEP_STEP_BUTTON]
      })
    )
    handleGo(ROUTES.HOME_STEP_PHASE_ONE)
    return
  }

  // 埋点 - 2步产品介绍step按钮点击 (仅在actived为0时触发)
  if (actived.value === 0) {
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.TWO_STEP_STEP_BUTTON,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.TWO_STEP_STEP_BUTTON]
      })
    )
  }

  handleGo(ROUTES.HOME_STEP_PHASE_TWO)
}

const handleTradingCondition = async () => {
  if (actived.value === 1) {
    // 埋点 - 1步产品介绍trading condition按钮点击
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.ONE_STEP_TRADING_CONDITION_BUTTON,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.ONE_STEP_TRADING_CONDITION_BUTTON]
      })
    )
    handleGo(ROUTES.HOME_TRADING_CONDITION_PHASE_ONE)
    return
  }

  // 埋点 - 2步产品介绍trading condition按钮点击 (仅在actived为0时触发)
  if (actived.value === 0) {
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.TWO_STEP_TRADING_CONDITION,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.TWO_STEP_TRADING_CONDITION]
      })
    )
  }

  handleGo(ROUTES.HOME_TRADING_CONDITION_PHASE_TWO)
}

const handleStart = async () => {
  // 埋点 - 2步产品介绍start按钮点击 (仅在actived为0时触发)
  if (actived.value === 0) {
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.TWO_STEP_START_BUTTON,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.TWO_STEP_START_BUTTON]
      })
    )
  }

  // 埋点 - 1步产品介绍start按钮点击 (仅在actived为1时触发)
  if (actived.value === 1) {
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.ONE_STEP_START_BUTTON,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.ONE_STEP_START_BUTTON]
      })
    )
    // handleTip()
    handleGo(ROUTES.ADD_CHALLENGE, {
      challengeType: 1
    })
    return
  }

  // 埋点 - 试用产品产品介绍start按钮点击 (仅在actived为2时触发)
  if (actived.value === 2) {
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.FREE_TRIAL_START_BUTTON,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.FREE_TRIAL_START_BUTTON]
      })
    )
  }

  const name = actived.value === 2 ? ROUTES.FREE_TRIAL : ROUTES.ADD_CHALLENGE
  handleGo(name)
}

const handleChallenge = async () => {
  // 埋点 - Challenge按钮点击
  Promise.resolve(
    saveProBurialPointLogApi({
      pointType: BURIAL_POINT_TYPE.HOME_CHALLENGE_BUTTON,
      type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.HOME_CHALLENGE_BUTTON]
    })
  )
  handleStart()
}
</script>

<style lang="scss" scoped>
.account-size {
  position: relative;
  padding: 0 13px;
  color: #fff;
  overflow: hidden;

  // margin-top: -90px;
  margin-top: -15px;

  .title-wrapper {
    position: absolute;
    top: 40px;
    left: 13px;
    z-index: 2;
    width: 330px;
    height: 50px;
    padding: 0 20px;
    background: url('@/assets/images/account-size-title-background@2x.png') bottom no-repeat;
    background-size: 100% 50px;
    overflow: visible;

    .title-image {
      position: absolute;
      bottom: 0;
      left: 2px;
      width: 67px;
      height: 63px;
      background: url('@/assets/images/account-size-title-image@2x.png') left bottom/contain
        no-repeat;
      object-fit: contain;
      overflow: visible;
    }

    .title {
      position: relative;
      z-index: 1;
      display: flex;
      align-items: center;
      height: 100%;
      margin-left: 50px;
      color: #010300;
      font-family: $font-family-sf-heavy;
      font-size: 18px;
      font-weight: 800;
      text-align: center;
      line-height: 24px;
      letter-spacing: 0;
    }
  }

  .content {
    position: relative;
    width: 100%;
    margin-top: 70px;
    padding: 0 15px 20px;
    background: #083b44;
    border-radius: 20px;
    opacity: 1;
    box-sizing: border-box;
    border: 1px solid #f7cd4e;
    overflow: hidden;

    .tab-list {
      position: relative;
      z-index: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 8px;
      padding: 20px 0;
      margin-bottom: 0;
      margin-top: 20px;

      .tab-item {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 104px;
        height: 38px;
        padding: 0 10px;
        background: rgb(0 0 0 / 20%);
        font-family: $font-family-sf-bold;
        font-size: 12px;
        text-align: center;
        border-radius: 24px;
        opacity: 1;
        border: 1px solid rgb(255 255 255 / 40%);
        line-height: 14px;
        letter-spacing: 0;
        cursor: pointer;

        &.active {
          color: #f15b43;
          border-color: #f15b43;
        }

        &:active {
          opacity: 0.8;
        }
      }
    }

    .con-title {
      font-family: $font-family-sf-bold;
      font-size: 14px;
      font-weight: 700;
      text-align: center;
      line-height: 1.2;
      margin-bottom: 16px;
    }

    .con-desc {
      padding: 0 12px;
      font-family: $font-family-sf;
      font-size: 15px;
      text-align: center;
      line-height: 24px;
      margin-bottom: 18px;
    }

    .con-btn {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 290px;
      height: 44px;
      margin: 0 auto;
      border: 1px solid #fff;
      background: linear-gradient(168deg, #f1f002 30%, #fab101 70%);
      color: #76380b;
      font-family: $font-family-sf-heavy;
      font-size: 18px;
      font-weight: 900;
      text-align: center;
      border-radius: 22px;
      cursor: pointer;
      margin-bottom: 12px;
      overflow: hidden;
      letter-spacing: 0.5px;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 50%;
        height: 100%;
        background: linear-gradient(
          to right,
          rgb(255 255 255 / 0%) 0%,
          rgb(255 255 255 / 80%) 50%,
          rgb(255 255 255 / 0%) 100%
        );
        transform: skewX(-25deg);
        animation: shine 3s linear infinite;
      }

      @keyframes shine {
        0%,
        10% {
          left: -150%;
        }

        100% {
          left: 150%;
        }
      }

      &:active {
        opacity: 0.9;
      }
    }

    .con-btn-list {
      display: flex;
      justify-content: center;
      gap: 8px;

      .btn-item {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 140.67px;
        height: 32px;
        background: rgb(0 0 0 / 24%);
        font-family: $font-family-sf-medium;
        font-size: 13px;
        font-weight: 500;
        text-align: center;
        border-radius: 22px;
        opacity: 1;
        border: 1px solid rgb(255 255 255 / 60%);
        backdrop-filter: blur(10px);
        line-height: 32px;
        letter-spacing: 0;

        &:active {
          opacity: 0.8;
        }
      }
    }
  }

  .home-challenge-btn {
    position: fixed;
    right: 20px;
    bottom: calc(env(safe-area-inset-bottom) + 65px);
    left: 20px;
    z-index: 999;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 50px;
    max-width: 500px;
    margin: 0 auto;
    background: linear-gradient(168deg, #f1f002 30%, #fab101 70%);
    color: #76380b;
    font-family: system-ui;
    font-size: 20px;
    font-weight: bolder;
    border-radius: 100px;
    letter-spacing: 0;
    border: 1px solid #fff;
    cursor: pointer;
    -webkit-font-smoothing: auto;
    -moz-osx-font-smoothing: auto;

    &:active {
      opacity: 0.8;
    }
  }
}
</style>
