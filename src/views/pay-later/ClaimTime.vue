<template>
  <div class="claim-time">
    <div class="claim-time-header">{{ t('PAY_LATER.CLAIM_TIME') }}</div>

    <div class="claim-time-container">
      <!-- 领取时间显示 -->
      <div class="time-slot-display">
        <div class="time-slot">
          <span class="time-value">2025.03.01 09:00:00-10:00:00</span>
        </div>
      </div>

      <!-- 限量提示文本 - 仅在Claim Now状态显示 -->
      <div
        v-if="
          !isCountdownMode &&
          !isDoneMode &&
          payLaterStore.payLaterData.claimState === payLaterStore.PAY_LATER_CLAIM_STATE.ON_GOING
        "
        class="limited-accounts"
      >
        <img
          src="@/assets/images/pay-later/pay-later-claim-time-tip-icon@2x.png"
          alt=""
          class="tip-icon"
        />
        <span>{{ t('PAY_LATER.LIMITED_ACCOUNTS') }}</span>
      </div>

      <!-- 按钮区域 -->
      <div class="claim-button-area">
        <!-- 包装器 -->
        <img
          class="wrapper-image"
          src="@/assets/images/pay-later/pay-later-claim-time-wrapper@2x.png"
          alt=""
        />

        <!-- 按钮显示 - 使用v-if/v-else-if/v-else确保只显示一个按钮 -->
        <!-- Claim Now按钮 -->
        <template v-if="!isCountdownMode && !isDoneMode">
          <div
            v-if="
              payLaterStore.payLaterData.claimState === payLaterStore.PAY_LATER_CLAIM_STATE.ON_GOING
            "
            class="claim-now-button"
            @click="handleClaimNow"
            :class="{ loading: isLoading }"
          >
            <img
              class="circle-image-mask"
              src="@/assets/images/pay-later/pay-later-claim-time-circle-mask@2x.png"
              alt=""
            />
            <span class="button-text" v-if="!isLoading">{{ t('PAY_LATER.CLAIM_NOW') }}</span>
            <span class="button-text loading-text" v-else>
              <span class="loading-spinner"></span>
            </span>
          </div>

          <!-- 按钮禁用状态 -->
          <div v-else class="disabled-button">
            <div class="circle-image"></div>
            <span class="button-text">
              {{ payLaterStore.getDisabledButtonText() }}
            </span>
          </div>
        </template>

        <!-- 倒计时 -->
        <div v-else-if="isCountdownMode" class="countdown-container">
          <div class="circle-image-countdown">
            <div class="sand-clock-container">
              <img
                src="@/assets/images/pay-later/pay-later-claim-time-sand-clock@2x.png"
                alt=""
                class="sand-clock"
              />
            </div>
            <div class="countdown-text">
              <Countdown
                :time="remainingSeconds"
                :not-started="
                  payLaterStore.payLaterData.claimState ===
                  payLaterStore.PAY_LATER_CLAIM_STATE.NOT_STARTED
                "
                @end="handleCountdownEnd"
              />
              <div class="countdown-label">{{ t('PAY_LATER.CLAIM') }}</div>
              <!-- 调试信息 -->
              <div class="debug-info" style="color: white; font-size: 10px; margin-top: 4px">
                秒数: {{ remainingSeconds }} | 状态: {{ payLaterStore.payLaterData.claimState }}
              </div>
            </div>
          </div>
        </div>

        <!-- 已完成 -->
        <div v-else class="done-button">
          <div class="circle-image"></div>
          <span class="button-text">{{ t('PAY_LATER.RECEIVED') }}</span>
        </div>
      </div>

      <!-- 底部提示文本 -->
      <div class="bottom-text">
        <!-- 已存在状态 -->
        <template v-if="isDoneMode">
          <div class="event-not-started-text">
            {{ t('PAY_LATER.EVENT_EXISTS') }}
          </div>
        </template>

        <!-- 倒计时状态 -->
        <template v-else-if="isCountdownMode">
          <div class="counting-text">
            {{ t('PAY_LATER.EVENT_NOT_STARTED_YET') }}
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePayLaterStore } from '@/stores/pay-later'
import { saveBurialPointLogApi } from '@/server/api/save-burial-point-log'
import { POPUP_BURIAL_POINT_TYPE } from '@/constants/enums'
import Countdown from './Countdown.vue'

const { t } = useI18n()
const payLaterStore = usePayLaterStore()
const isLoading = ref(false)
const remainingSeconds = ref(0)
let countdownTimer = null

// 定义组件接收的props
const emit = defineEmits(['claim-now', 'countdown-end'])

// 计算属性：是否显示倒计时
const isCountdownMode = computed(() => {
  // 当状态为NOT_STARTED时，强制显示倒计时
  if (payLaterStore.payLaterData.claimState === payLaterStore.PAY_LATER_CLAIM_STATE.NOT_STARTED) {
    return true
  }
  // 否则当倒计时秒数大于0时显示倒计时
  return remainingSeconds.value > 0
})

// 计算属性：是否是已完成模式
const isDoneMode = computed(() => {
  return payLaterStore.payLaterData.userClaimState === payLaterStore.USER_CLAIM_STATE.RECEIVED
})

// 启动倒计时
const startCountdown = () => {
  // 清除已有的倒计时
  if (countdownTimer) {
    clearInterval(countdownTimer)
  }

  // 使用接口返回的countDownSeconds，并确保它已经加载完成
  if (payLaterStore.payLaterData.claimState === payLaterStore.PAY_LATER_CLAIM_STATE.NOT_STARTED) {
    // 只使用接口返回的值，避免使用默认值
    if (payLaterStore.payLaterData.countDownSeconds > 0) {
      remainingSeconds.value = payLaterStore.payLaterData.countDownSeconds
    } else {
      console.log('接口返回的倒计时秒数为0或未定义，使用测试值')
      remainingSeconds.value = 172800 // 仅用于测试的2天倒计时
    }
  } else {
    remainingSeconds.value = payLaterStore.payLaterData.countDownSeconds || 0
  }

  console.log(
    'ClaimTime设置倒计时秒数:',
    remainingSeconds.value,
    '原始数据:',
    payLaterStore.payLaterData.countDownSeconds,
    '状态:',
    payLaterStore.payLaterData.claimState
  )

  // 如果秒数大于0，则启动倒计时
  if (remainingSeconds.value > 0) {
    countdownTimer = setInterval(() => {
      if (remainingSeconds.value <= 0) {
        clearInterval(countdownTimer)
        emit('countdown-end')
        return
      }
      remainingSeconds.value--
    }, 1000)
  }
}

// 领取按钮点击事件
const handleClaimNow = async () => {
  if (isLoading.value) return

  isLoading.value = true
  try {
    // // 记录埋点 - 点击领取按钮
    // Promise.resolve(
    //   saveBurialPointLogApi({
    //     pointType: POPUP_BURIAL_POINT_TYPE.PAY_LATER_CLAIM_BUTTON_CLICK
    //   })
    // )

    // 调用领取API
    const response = await payLaterStore.claimPayLaterAccount()

    // 领取结果
    const result = response.data?.userClaimResult || payLaterStore.USER_CLAIM_RESULT.FAIL

    // 发送结果到父组件
    emit('claim-now', result)

    // 如果领取成功，记录成功埋点
    // if (result === payLaterStore.USER_CLAIM_RESULT.SUCCESS) {
    //   Promise.resolve(
    //     saveBurialPointLogApi({
    //       pointType: POPUP_BURIAL_POINT_TYPE.PAY_LATER_CLAIM_SUCCESS
    //     })
    //   )
    // }
  } catch (error) {
    console.error('Failed to claim pay later account:', error)
    // 发送失败结果到父组件
    emit('claim-now', payLaterStore.USER_CLAIM_RESULT.FAIL)
  } finally {
    isLoading.value = false
  }
}

// 倒计时结束的回调
const handleCountdownEnd = () => {
  emit('countdown-end')
}

// 组件挂载时启动倒计时，但确保在 store 加载完成后
onMounted(async () => {
  // 如果数据还未加载，先尝试获取数据
  if (!payLaterStore.payLaterData.countDownSeconds && !payLaterStore.loading) {
    try {
      console.log('开始加载 payLater 数据')
      await payLaterStore.fetchPayLaterDetail()
      console.log('加载完成，倒计时秒数:', payLaterStore.payLaterData.countDownSeconds)
    } catch (error) {
      console.error('加载 payLater 数据出错:', error)
    }
  }

  // 启动倒计时
  startCountdown()
})

// 组件卸载前清除倒计时
onBeforeUnmount(() => {
  if (countdownTimer) {
    clearInterval(countdownTimer)
  }
})
</script>

<style lang="scss" scoped>
.claim-time {
  position: relative;
  margin-top: 10px; // 距离上面卡片的距离
  padding: 0 16px;

  .claim-time-header {
    color: #fff;
    font-size: 18px;
    font-weight: 600;
    text-align: center;
    margin-bottom: 15px;
  }

  .claim-time-container {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;

    .time-slot-display {
      display: flex;
      justify-content: center;
      margin-bottom: 15px;

      .time-slot {
        padding: 8px 18px;
        color: #fff700;
        font-size: 19px;
        font-weight: 800;
        text-align: center;
        border-radius: 20px;
      }
    }

    .limited-accounts {
      position: absolute;
      top: 70px;
      z-index: 1000;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 210px;
      padding: 4px 17px;
      background: linear-gradient(90deg, #fff2b1 19%, #fffbe8 56%, #ffe76c 91%);
      gap: 8px;
      min-height: 50px;
      border-radius: 4px;
      margin-bottom: 20px;
      box-shadow: 0 2px 4px rgb(0 0 0 / 10%);

      &::after {
        content: '';
        position: absolute;
        bottom: -8px;
        left: 50%;
        transform: translateX(-50%);
        width: 0;
        height: 0;
        border-left: 12px solid transparent;
        border-right: 12px solid transparent;
        border-top: 10px solid #fffade;
      }

      .tip-icon {
        width: 42.6px;
        height: 42.6px;
      }

      span {
        max-width: 136px;
        color: #472c00;
        font-size: 14px;
        font-weight: bold;
      }
    }

    .claim-button-area {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 229.5px;
      height: 221px;

      &:active {
        opacity: 0.8;
        transform: scale(0.98);
      }

      .wrapper-image {
        position: absolute;
        width: 100%;
        height: 100%;
        object-fit: contain;
      }

      .claim-now-button,
      .countdown-container,
      .done-button,
      .disabled-button {
        position: relative;
        z-index: 1;
        display: flex;
        justify-content: center;
        align-items: center;
        width: 157px;
        height: 157px;

        .circle-image,
        .circle-image-countdown {
          position: absolute;
          width: 100%;
          height: 100%;
          background-color: #1340c2;
          border-radius: 50%;
          box-shadow: 0 0 15px rgb(59 125 255 / 50%);
          border: 2px solid rgb(255 255 255 / 20%);
        }

        .circle-image-mask {
          position: absolute;
          z-index: 1;
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .button-text {
          position: relative;
          z-index: 2;
          color: #fff;
          font-size: 26px;
          font-weight: 800;
        }

        .loading-text {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .loading-spinner {
          display: inline-block;
          width: 32px;
          height: 32px;
          border: 3px solid rgb(255 255 255 / 30%);
          border-radius: 50%;
          border-top-color: #fff;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }

          100% {
            transform: rotate(360deg);
          }
        }
      }

      .disabled-button {
        // opacity: 0.7;

        .button-text {
          font-size: 30px;
          font-weight: bold;
        }
      }

      .countdown-container {
        position: relative;

        .circle-image-countdown {
          position: absolute;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          width: 100%;
          height: 100%;
          padding: 22px 0;
          overflow: hidden;
          background-color: #1340c2;
          border-radius: 50%;

          // box-shadow: 0 0 15px rgb(59 125 255 / 50%);
          // border: 4px solid rgb(0 255 255 / 70%);
        }

        .sand-clock-container {
          position: relative;
          z-index: 2;
          display: flex;
          justify-content: center;
          margin-bottom: 5px;

          .sand-clock {
            display: block;
            width: 51px;
            height: 63px;
          }
        }

        .countdown-text {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;

          // .countdown-timer {
          //   display: flex;
          //   justify-content: center;
          //   align-items: center;
          //   color: #fff;
          //   font-size: 16px;
          //   font-weight: 600;
          //   text-shadow: 0 1px 0.45px #04295b;

          //   .timer-unit {
          //     display: flex;
          //     align-items: center;

          //     .timer-value {
          //       min-width: 12px;
          //       text-align: right;
          //     }

          //     .timer-label {
          //       margin-left: 2px;
          //     }
          //   }

          //   .timer-separator {
          //     margin: 0 2px;
          //   }
          // }

          .countdown-label {
            color: #fff;
            font-size: 16px;
            font-weight: 600;
            margin-top: 8px;
          }
        }
      }
    }

    .bottom-text {
      width: 318px;
      height: 48px;
      text-align: center;

      .event-not-started-text,
      .counting-text,
      .success-text {
        position: relative;
        margin: 0 auto;
        padding: 8px 26px;
        background: rgb(0 0 0 / 40%);
        color: #fff;
        font-size: 11px;
        font-weight: 500;
        backdrop-filter: blur(10px);
        border-radius: 8px;

        &::before {
          content: '';
          position: absolute;
          top: -10px;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 0;
          border-left: 10px solid transparent;
          border-right: 10px solid transparent;
          border-bottom: 10px solid rgb(0 0 0 / 40%);
          backdrop-filter: blur(10px);
        }
      }
    }
  }
}
</style>
