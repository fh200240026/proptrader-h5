<template>
  <div class="claim-time">
    <!-- 账户选择 -->
    <AccountSelector />

    <div class="claim-time-header">
      <img
        src="@/assets/images/pay-later/pay-later-claim-time-title-line-left@2x.png"
        alt=""
        class="header-line left-line"
      />
      {{ t('PAY_LATER.CLAIM_TIME') }}
      <img
        src="@/assets/images/pay-later/pay-later-claim-time-title-line-right@2x.png"
        alt=""
        class="header-line right-line"
      />
    </div>

    <div
      class="claim-time-container"
      v-loading="{
        show: payLaterStore.detailLoading,
        size: '28',
        height: 350
      }"
    >
      <!-- 领取时间显示 -->
      <div class="time-slot-display">
        <div class="time-slot">
          <template
            v-if="
              payLaterStore.payLaterData.claimState === payLaterStore.PAY_LATER_CLAIM_STATE.CLOSED
            "
          >
            <span class="time-value">{{ t('PAY_LATER.COMING_SOON') }}</span>
          </template>
          <template v-else>
            <span class="time-value">{{ claimTimePoint }}</span>
          </template>
        </div>
      </div>

      <!-- 限量提示文本 - 仅在Claim Now状态显示 -->
      <div
        v-if="
          !isCountdownMode &&
          !isAccountDone &&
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

        <!-- 显示按钮或已完成状态 -->
        <div v-if="isAccountDone" class="done-button">
          <div class="circle-image"></div>
          <span class="button-text">{{ t('PAY_LATER.RECEIVED') }}</span>
        </div>

        <!-- 倒计时状态 -->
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
            </div>
          </div>
        </div>

        <!-- Claim Now按钮 -->
        <div
          v-else-if="canClaimSelectedAccount"
          class="claim-now-button"
          @click="handleClaimNow"
          :class="{ loading: isHandleClaimNowLoading }"
        >
          <img
            class="circle-image-mask"
            src="@/assets/images/pay-later/pay-later-claim-time-circle-mask@2x.png"
            alt=""
          />
          <span class="button-text" v-if="!isHandleClaimNowLoading">{{
            t('PAY_LATER.CLAIM_NOW')
          }}</span>
          <span class="button-text loading-text" v-else>
            <span class="loading-spinner"></span>
          </span>
        </div>

        <!-- 按钮禁用状态 - 最后判断 -->
        <div v-else class="disabled-button">
          <div class="circle-image"></div>
          <span class="button-text">
            {{ payLaterStore.getDisabledButtonText() }}
          </span>
        </div>
      </div>

      <!-- 底部提示文本 -->
      <div class="bottom-text">
        <!-- 已存在状态 -->
        <template v-if="isAccountDone">
          <div class="event-not-started-text" v-html="formattedEventExistsText"></div>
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
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePayLaterStore } from '@/stores/pay-later'
import { saveBurialPointLogApi } from '@/server/api/save-burial-point-log'
import { POPUP_BURIAL_POINT_TYPE } from '@/constants/enums'
import Countdown from './Countdown.vue'
import AccountSelector from './AccountSelector.vue'

const { t } = useI18n()
const payLaterStore = usePayLaterStore()
const isHandleClaimNowLoading = ref(false)
const remainingSeconds = ref(0)
let countdownTimer = null

// 获取活动时间的日期和时间部分
const getActivityTimeParts = () => {
  if (
    payLaterStore.payLaterData.claimTimeList &&
    payLaterStore.payLaterData.claimTimeList.length > 0
  ) {
    const timePoint = payLaterStore.payLaterData.claimTimeList[0].timePoint || ''
    // 直接用空格分割
    const parts = timePoint.split(' ')

    if (parts.length >= 2) {
      return {
        date: parts[0], // 日期部分
        time: parts[1] // 时间部分
      }
    }

    return { date: timePoint, time: '' }
  }

  return { date: '', time: '' }
}

// 计算属性：显示的日期
const displayDate = computed(() => {
  const dateStr = getActivityTimeParts().date
  // 转换日期格式 YYYY-MM-DD 到 DD/MM/YYYY
  if (dateStr && dateStr.match(/^\d{4}-\d{2}-\d{2}$/)) {
    const [year, month, day] = dateStr.split('-')
    return `${day}-${month}-${year}`
  }
  return dateStr
})

// 计算属性：显示的时间
const displayTime = computed(() => {
  return getActivityTimeParts().time
})

// 定义组件接收的props
const emit = defineEmits(['claim-now', 'countdown-end', 'claim-result'])

// 计算属性：是否显示倒计时
const isCountdownMode = computed(() => {
  // 当状态为NOT_STARTED时，强制显示倒计时
  if (
    payLaterStore.payLaterData.claimState === payLaterStore.PAY_LATER_CLAIM_STATE.NOT_STARTED &&
    remainingSeconds.value > 0
  ) {
    return true
  }
  return false
})

// 计算属性：当前选择的账户是否已完成（已领取）
const isAccountDone = computed(() => {
  const selectedSize = payLaterStore.payLaterData.selectedAccountSize

  // 如果选中的账户规模等于当前用户的账户规模，并且用户已领取
  if (selectedSize === payLaterStore.payLaterData.accountBalance) {
    return payLaterStore.payLaterData.userClaimState === payLaterStore.USER_CLAIM_STATE.RECEIVED
  }

  // 如果选中的账户规模不在可领取列表中，说明已被领取
  return !payLaterStore.payLaterData.accountSizeList.includes(selectedSize)
})

// 计算属性：是否可以领取当前选择的账户
const canClaimSelectedAccount = computed(() => {
  const selectedSize = payLaterStore.payLaterData.selectedAccountSize

  // 活动必须在进行中
  if (payLaterStore.payLaterData.claimState !== payLaterStore.PAY_LATER_CLAIM_STATE.ON_GOING) {
    return false
  }

  // 账户规模必须在可领取列表中
  return payLaterStore.payLaterData.accountSizeList.includes(selectedSize)
})

// 计算属性：是否是已完成模式
const isDoneMode = computed(() => {
  return payLaterStore.payLaterData.userClaimState === payLaterStore.USER_CLAIM_STATE.RECEIVED
})

// 改为计算属性 + watch 的方式
const storeCountDown = computed(() => payLaterStore.payLaterData.countDownSeconds || 0)

// 先定义restartCountdown函数
const restartCountdown = () => {
  // 清除现有计时器并重新开始
  if (countdownTimer) clearInterval(countdownTimer)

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

// 监听store的变化并更新
watch(
  storeCountDown,
  newVal => {
    // 当store值变化时重置倒计时
    remainingSeconds.value = newVal
    restartCountdown()
  },
  { immediate: true }
)

// 领取按钮点击事件
const handleClaimNow = async () => {
  if (isHandleClaimNowLoading.value) return

  // 先通过父组件进行KYC验证
  let kycValid = false
  await emit('claim-now', isValid => {
    kycValid = isValid
  })
  console.log('ClaimTime: kycValid', kycValid)
  // 如果KYC验证不通过，直接返回
  if (!kycValid) return

  isHandleClaimNowLoading.value = true
  try {
    // 调用领取API，传入选择的账户规模
    const response = await payLaterStore.claimPayLaterAccount()

    // 领取结果
    const result = response.data?.userClaimResult

    // 发送结果到父组件
    emit('claim-result', result)
  } catch (error) {
    console.error('Failed to claim pay later account:', error)
    // 发送失败结果
    emit('claim-result', payLaterStore.USER_CLAIM_RESULT.FAIL)
  } finally {
    isHandleClaimNowLoading.value = false
  }
}

// 倒计时结束的回调
const handleCountdownEnd = () => {
  emit('countdown-end')
}

// 组件卸载前清除倒计时
onBeforeUnmount(() => {
  if (countdownTimer) {
    clearInterval(countdownTimer)
  }
})

// 处理文本高亮的计算属性
const formattedEventExistsText = computed(() => {
  // 获取原始文本
  const formattedAccountSize =
    '$' + payLaterStore.payLaterData.selectedAccountSize?.toLocaleString()
  const rawText = t('PAY_LATER.EVENT_EXISTS', {
    accountSize: formattedAccountSize
  })
  // 处理高亮标签
  return rawText.replace(
    /\[\[highlight\]\](.*?)\[\[\/highlight\]\]/g,
    '<span class="highlight">$1</span>'
  )
})

// 在script部分添加计算属性
// 计算属性：安全获取timePoint
const claimTimePoint = computed(() => {
  return payLaterStore?.payLaterData?.claimTimeList?.[0]?.timePoint || ''
})
</script>

<style lang="scss" scoped>
.claim-time {
  position: relative;
  height: 365px;
  padding: 0 16px;

  .claim-time-header {
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 30px 0 0;
    color: #fff;
    font-size: 19px;
    font-weight: bold;
    text-align: center;

    .header-line {
      width: 76.5px;
      height: auto;
    }

    .left-line {
      // margin-right: 10px;
    }

    .right-line {
      // margin-left: 10px;
    }
  }

  .claim-time-container {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 270px;

    .time-slot-display {
      display: flex;
      justify-content: center;
      align-items: center;

      .time-slot {
        padding: 8px 18px;
        color: #fff700;
        font-size: 19px;
        font-weight: 800;
        text-align: center;
        border-radius: 20px;
        white-space: nowrap;

        .time-value {
        }

        .date-part {
          margin-right: 12px; // 调整这里的间距大小
        }

        .time-part {
          // 时间部分的样式
        }
      }
    }

    .limited-accounts {
      position: absolute;
      top: 60px;
      z-index: 1000;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 210px;
      margin: -8px 0 0;
      padding: 4px 17px;
      background: linear-gradient(90deg, #fff2b1 19%, #fffbe8 56%, #ffe76c 91%);
      gap: 8px;
      min-height: 50px;
      border-radius: 4px;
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
        display: -webkit-box;
        color: #472c00;
        font-size: 14px;
        font-weight: bold;
        line-height: 1.2;
        max-width: 136px;
        max-height: 38px;
        overflow: hidden;
        text-overflow: ellipsis;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        line-clamp: 2;
      }
    }

    .claim-button-area {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 229.5px;
      height: 221px;
      margin: -14px 0 0;

      .wrapper-image {
        position: absolute;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .claim-now-button {
        &:active {
          opacity: 0.8;
          transform: scale(0.98);
        }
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
          width: 167.5px;
          height: 167.5px;
          object-fit: contain;
        }

        .button-text {
          position: relative;
          z-index: 2;
          color: #fff;
          font-size: 30px;
          font-weight: bold;
          text-align: center;
          line-height: 1;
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
          text-align: center;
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
          margin-top: 2px;

          .countdown-label {
            color: #fff;
            font-size: 16px;
            font-weight: 600;
            margin-top: 2px;
          }
        }
      }
    }

    .bottom-text {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 318px;
      height: 40px;
      margin: -20px 0 0;
      text-align: center;

      .event-not-started-text,
      .counting-text,
      .success-text {
        position: relative;
        margin: 0 auto;
        padding: 4px 26px;
        background: rgb(0 0 0 / 40%);
        color: #fff;
        font-size: 11px;
        font-weight: 500;
        backdrop-filter: blur(10px);
        border-radius: 8px;

        :deep(.highlight) {
          color: #ff6060;
          font-weight: bold;
        }

        &::before {
          content: '';
          position: absolute;
          top: -4px;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 0;
          height: 0;
          border-left: 10px solid transparent;
          border-right: 10px solid transparent;
          border-bottom: 8.5px solid rgb(0 0 0 / 40%);
        }
      }
    }
  }
}
</style>
