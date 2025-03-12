<template>
  <div class="account-size">
    <div class="title">{{ TEXTS.HOME.ACCOUNTSIZE.TITLE }}</div>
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
    <div class="content">
      <div style="position: relative; z-index: 1">
        <div class="con-title">{{ currentTitleText }}</div>
        <div class="con-desc">{{ currentDescText }}</div>
        <div v-loading="startChallengeLoading" class="con-btn" @click="handleStart()">
          {{ TEXTS.HOME.ACCOUNTSIZE.START }}
        </div>
        <div v-if="actived !== 2" class="con-btn-list">
          <div class="btn-item" @click="handleStep()">
            {{ TEXTS.HOME.ACCOUNTSIZE.STEP }}
          </div>
          <div class="btn-item" @click="handleTradingCondition()">
            {{ TEXTS.HOME.ACCOUNTSIZE.TRADING_CONDITION }}
          </div>
        </div>
      </div>
    </div>
    <div class="challenge-btn" @click="handleChallenge()">
      {{ TEXTS.HOME.ACCOUNTSIZE.CHALLENGE }}
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { TEXTS } from '@constants/texts'
import { computed, ref } from 'vue'
import { showToast } from 'vant'
import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'
import { saveProBurialPointLogApi } from '@/server/api/save-pro-burial-point-log'

const props = defineProps({
  showBtn: {
    type: Boolean,
    default: true
  }
})

const router = useRouter()

const actived = ref(0)

const list = [
  TEXTS.HOME.ACCOUNTSIZE.CHALLENGE2,
  TEXTS.HOME.ACCOUNTSIZE.CHALLENGE1,
  TEXTS.HOME.ACCOUNTSIZE.FREE
]

const titleList = [
  TEXTS.HOME.ACCOUNTSIZE.CHALLENGE2_TITLE,
  TEXTS.HOME.ACCOUNTSIZE.CHALLENGE1_TITLE,
  TEXTS.HOME.ACCOUNTSIZE.FREE_TITLE
]
const descList = [
  TEXTS.HOME.ACCOUNTSIZE.DESC2,
  TEXTS.HOME.ACCOUNTSIZE.DESC1,
  TEXTS.HOME.ACCOUNTSIZE.DESC_FREE
]

const currentTitleText = computed(() => list[actived.value])
const currentDescText = computed(() => descList[actived.value])

const startChallengeLoading = ref(false)

const handleTip = async () => {
  showToast({
    message: TEXTS.HOME.ACCOUNTSIZE.TOAST,
    position: 'middle'
  })
}

const handleGo = async name => {
  try {
    startChallengeLoading.value = true
    await router.push({ name })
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
    handleTip()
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

  handleGo(ROUTES.HOME_STEP)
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
    handleTip()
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

  handleGo(ROUTES.HOME_TRADING_CONDITION)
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
    handleTip()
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
  padding: 132px 20px 0;
  color: #fff;
  overflow: hidden;
  margin-top: -100px;

  .title {
    position: relative;
    z-index: 0;
    font-family: system-ui;
    font-size: 20px;
    font-weight: 900;
    text-align: center;
    line-height: 24px;
    letter-spacing: 0;
    margin-bottom: 24px;
    -webkit-font-smoothing: auto;
    -moz-osx-font-smoothing: auto;

    &::before {
      position: absolute;
      top: -28.6px;
      left: -80px;
      display: block;
      width: 61px;
      height: 89px;
      background-image: url('@/assets/images/home_account_size_title_bac2.png');
      background-size: 100% 100%;
      content: '';
      transform: scale(5);
    }

    &::after {
      position: absolute;
      top: -28.6px;
      right: -80px;
      display: block;
      width: 61px;
      height: 89px;
      background-image: url('@/assets/images/home_account_size_title_bac1.png');
      background-size: 100% 100%;
      content: '';
      transform: scale(5);
    }
  }

  .tab-list {
    position: relative;
    z-index: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    margin-bottom: 27px;

    .tab-item {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 104px;
      height: 38px;
      padding: 0 10px;
      background: rgb(0 0 0 / 20%);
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
    }
  }

  .content {
    position: relative;
    width: 100%;
    background: #0d3f3c;
    border-radius: 20px;
    opacity: 1;
    box-sizing: border-box;
    border: 1px solid #f7cd4e;
    overflow: hidden;
    padding-bottom: 22px;

    &::before {
      position: absolute;
      right: -36px;
      bottom: -14px;
      display: block;
      width: 239px;
      height: 106px;
      background: url('@/assets/images/home_account_size_bac.png') center/cover no-repeat;
      content: '';
    }

    .con-title {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 213.71px;
      height: 36.02px;
      margin: 0 auto;
      padding: 0 10px;
      background: url('@/assets/images/home_account_size_bac2.png') center/cover no-repeat;
      font-size: 14px;
      font-weight: 900;
      text-align: center;
      margin-top: -1px;
      line-height: 1.2;
      margin-bottom: 16.66px;
    }

    .con-desc {
      padding: 0 12px;
      font-size: 15px;
      text-align: left;
      line-height: 24px;
      margin-bottom: 18px;
    }

    .con-btn {
      width: 290px;
      height: 44px;
      margin: 0 auto;
      background: #f15b44;
      font-size: 18px;
      font-weight: 500;
      text-align: center;
      border-radius: 22px;
      line-height: 44px;
      cursor: pointer;
      margin-bottom: 12px;
    }

    .con-btn-list {
      display: flex;
      justify-content: center;
      gap: 8px;

      .btn-item {
        width: 140.67px;
        height: 32px;
        background: rgb(0 0 0 / 24%);
        font-size: 13px;
        font-weight: 500;
        text-align: center;
        border-radius: 22px;
        opacity: 1;
        border: 1px solid rgb(255 255 255 / 60%);
        backdrop-filter: blur(10px);
        line-height: 32px;
        letter-spacing: 0;
      }
    }
  }

  .challenge-btn {
    position: fixed;
    right: 20px;
    bottom: 20px;
    left: 20px;
    z-index: 999;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 50px;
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
  }
}
</style>
