<template>
  <div class="account-card">
    <div class="account-value">
      <span class="label">{{ t('FREE_ACCOUNT.ACCOUNT') }}</span>
      <span class="unit">$</span>
      <span class="value">{{ freeAccountStore.freeAccountData.accountBalance }}</span>
    </div>

    <div class="account-features">
      <div class="feature-item">
        <span class="dot"></span>
        <span class="text">{{ t('FREE_ACCOUNT.TWO_STEP') }}</span>
      </div>
      <div class="feature-item">
        <span class="dot"></span>
        <span class="text">{{ t('FREE_ACCOUNT.UP_TO') }}</span>
      </div>

      <div class="feature-item">
        <span class="dot"></span>
        <span class="text">{{ t('FREE_ACCOUNT.VALID_DAYS') }}</span>
      </div>
      <div class="feature-item">
        <span class="dot"></span>
        <span class="text">{{ t('FREE_ACCOUNT.ONE_WITHDRAWAL') }}</span>
      </div>
    </div>

    <!-- 时间段区域 -->
    <div class="time-slots-container">
      <div class="time-slots-scroll">
        <div class="time-slots">
          <div
            v-for="(timeSlot, index) in freeAccountStore.freeAccountData.giveTimeList"
            :key="timeSlot.timeCode"
            class="time-slot"
            :class="{
              active: freeAccountStore.isTimeSlotOngoing(timeSlot.giveState),
              closed: timeSlot.giveState === freeAccountStore.FREE_ACCOUNT_GIVE_STATE.CLOSED
            }"
          >
            <div class="timezone">{{ t('FREE_ACCOUNT.TIMEZONE') }}</div>
            <div class="time">{{ timeSlot.timePoint }}</div>
            <div class="status">
              {{ freeAccountStore.getTimeSlotStatusText(timeSlot.giveState, timeSlot) }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 倒计时部分 -->
    <div class="countdown">
      <span class="end-up">{{ t('FREE_ACCOUNT.COUNTDOWN') }}</span>
      <Countdown
        :time="freeAccountStore.freeAccountData.countDownSeconds"
        :enable-flip="true"
        @end="handleCountdownEnd"
      />
    </div>

    <!-- 获取按钮 -->
    <div v-if="freeAccountStore.isButtonDisabled()" class="button-disabled">
      <span class="button-text">{{ freeAccountStore.getButtonText() }}</span>
    </div>
    <div
      v-else
      class="get-now-button"
      @click="handleGetNow"
      :class="{ disabled: isGetNowButtonLoading }"
    >
      <img
        class="button-bg"
        src="@/assets/images/free-account/free-account-btn-get-now@2x.png"
        alt=""
      />
      <div v-if="!isGetNowButtonLoading" class="button-text-container">
        <span class="button-text">{{ freeAccountStore.getButtonText() }}</span>
        <span class="remaining">
          {{ t('FREE_ACCOUNT.REMAINING') }}: {{ freeAccountStore.freeAccountData.remainNum }}
        </span>
      </div>
      <div v-else class="button-text-container">
        <span class="button-text loading-text">
          <span class="loading-spinner"></span>
        </span>
      </div>
    </div>

    <!-- 获取成功信息 -->
    <div class="success-info">
      <div class="success-info-content">
        <transition-group name="slide-fade" tag="div" class="messages-wrapper">
          <div
            v-for="(logItem, index) in displayLogList"
            :key="index"
            class="message-item"
            v-show="currentLogIndex === index"
            v-html="logItem.html"
          ></div>
        </transition-group>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onBeforeUnmount, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import Countdown from './Countdown.vue'
import { useFreeAccountStore } from '@/stores/free-account'
import { saveBurialPointLogApi } from '@/server/api/save-burial-point-log'
import { POPUP_BURIAL_POINT_TYPE } from '@/constants/enums'

const { t } = useI18n()
const freeAccountStore = useFreeAccountStore()

// 获取领取记录状态
const displayLogList = ref([])
const currentLogIndex = ref(0)
let logRotationTimer = null
// 添加获取按钮loading状态
const isGetNowButtonLoading = ref(false)

// 初始化领取记录并开始轮播
const initGiveLogList = async () => {
  try {
    await freeAccountStore.fetchFreeAccountGiveLogList()

    // 构建显示文本列表
    if (freeAccountStore.giveLogList.length > 0) {
      displayLogList.value = freeAccountStore.giveLogList.map(item =>
        freeAccountStore.formatGiveLogText(item)
      )
    } else {
      // 如果没有记录，使用store中的模拟数据
      displayLogList.value = freeAccountStore.mockLogs.map(mockItem =>
        freeAccountStore.formatMockLogText(mockItem)
      )
    }

    // 开始轮播
    startLogRotation()
  } catch (error) {
    console.error('Failed to fetch free account give log list:', error)
    // 出错时使用store中的模拟数据
    displayLogList.value = freeAccountStore.mockLogs.map(mockItem =>
      freeAccountStore.formatMockLogText(mockItem)
    )
    startLogRotation()
  }
}

// 开始轮播
const startLogRotation = () => {
  if (displayLogList.value.length <= 1) return

  logRotationTimer = setInterval(() => {
    currentLogIndex.value = (currentLogIndex.value + 1) % displayLogList.value.length
  }, 3000)
}

// 获取按钮点击事件
const handleGetNow = async () => {
  try {
    // 记录埋点 - 免费账户领取页面点击领取按钮（非阻塞方式）。后端加了，这里先注释
    // Promise.resolve(
    //   saveBurialPointLogApi({
    //     pointType: POPUP_BURIAL_POINT_TYPE.FREE_ACCOUNT_GIVE_PAGE_BUTTON_CLICK
    //   })
    // )

    // 设置加载状态为true
    isGetNowButtonLoading.value = true
    // 调用领取免费账户API，使用时间点领取方式
    const response = await freeAccountStore.giveFreeAccount(
      freeAccountStore.FREE_ACCOUNT_GIVE_WAY.TIME_POINT
    )

    // 根据领取结果处理
    const result = response.data?.userGiveResult

    // 如果领取成功，记录埋点 - 免费账户领取页面领取成功。后端加了，这里先注释
    // if (result === freeAccountStore.USER_GIVE_RESULT.SUCCESS) {
    //   Promise.resolve(
    //     saveBurialPointLogApi({
    //       pointType: POPUP_BURIAL_POINT_TYPE.FREE_ACCOUNT_GIVE_PAGE_SUCCESS
    //     })
    //   )
    // }

    // 通知父组件显示对应弹窗
    emit('getNow', result)
  } catch (error) {
    console.error('Failed to get free account:', error)
    // 发生错误时，显示领取失败的弹窗
    emit('getNow', freeAccountStore.USER_GIVE_RESULT.FAIL)
  } finally {
    // 无论成功失败，都设置加载状态为false
    isGetNowButtonLoading.value = false
  }
}

// 倒计时结束回调
const handleCountdownEnd = () => {
  // 向父组件通知倒计时结束
  emit('countdownEnd')
}

// 定义事件
const emit = defineEmits(['countdownEnd', 'getNow'])

// 组件挂载时初始化领取记录
onMounted(() => {
  // 不再重复调用fetchFreeAccountGiveDetail，由父组件统一调用
  initGiveLogList()
})

// 组件卸载前清除定时器
onBeforeUnmount(() => {
  if (logRotationTimer) {
    clearInterval(logRotationTimer)
  }
})
</script>

<style lang="scss" scoped>
// 账户卡片样式
.account-card {
  position: absolute;
  top: 85px;
  left: 16px;
  width: 346px;
  height: 360px;
  margin: 0 auto;
  border-radius: 24px;
  overflow: visible;
  margin-bottom: 15px;

  .account-value {
    position: absolute;
    top: 15px;
    left: 36px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    height: 90px;

    .label {
      color: #fefee6;
      font-size: 14px;
      font-weight: 600;
      line-height: 24px;
    }

    .unit {
      position: absolute;
      bottom: 12px;
      left: 0;
      color: #fefee6;
      font-size: 32px;
      font-weight: 800;
      line-height: 24px;
    }

    .value {
      position: absolute;
      bottom: 0;
      left: 5px;
      color: #fefee6;
      font-size: 70px;
      font-weight: 700;
      line-height: 1;
      margin-left: 20px;
    }
  }

  .account-features {
    position: absolute;
    top: 95px;
    left: 16px;
    display: flex;
    flex-wrap: wrap;
    width: 220px;
    margin: 10px 0 0 20px;

    .feature-item {
      display: flex;
      align-items: center;
      height: 20px;
      min-width: 70px;

      // max-width: 110px;
      margin: 0 4px;

      .dot {
        width: 4px;
        height: 4px;
        background-color: #fff;
        border-radius: 50%;
        margin: 1.5px 4px 0 0;
      }

      .text {
        color: #fff;
        font-size: 10px;
        font-weight: 500;
        line-height: 20px;
      }
    }
  }

  // 时间段容器和样式
  .time-slots-container {
    position: absolute;
    top: 165px;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    padding: 0 8px;
    border-radius: 12px;
    overflow: hidden;
  }

  .time-slots-scroll {
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none; /* Firefox */
    -ms-overflow-style: none; /* IE and Edge */
    &::-webkit-scrollbar {
      display: none; /* Chrome, Safari, Opera */
    }
  }

  .time-slots {
    display: flex;
    width: max-content;
    min-width: 100%;

    .time-slot {
      display: flex;
      flex-direction: column;
      align-items: center;
      flex: 0 0 auto;
      width: 110px; /* 固定宽度，保证最多显示3个 */
      padding: 8px 4px;
      text-align: center;
      border-radius: 8px;

      .timezone {
        font-size: 10px;
        font-weight: normal;
      }

      .time {
        color: #333;
        font-size: 15px;
        font-weight: bold;
      }

      .status {
        display: flex;
        justify-content: center;
        align-items: center;
        min-width: 82px;
        min-height: 24px;
        padding: 2px;
        color: #333;
        font-family: $font-family-sf-ui-display;
        font-size: 13px;
        font-weight: normal;
        line-height: 1;
      }

      &.active {
        .timezone {
          color: #ff0c0c;
        }

        .time {
          color: #ff0c0c;
        }

        .status {
          color: #fff;
          background-color: #ff0c0c;
          border-radius: 376px;
          font-weight: 600;
        }
      }

      &.closed {
        opacity: 0.7;
      }
    }
  }

  // 倒计时样式
  .countdown {
    position: absolute;
    top: 240px;
    left: 50%;
    transform: translateX(-50%) translateZ(0);
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    margin: -4px auto 0;
    padding: 8px 15px;
    border-radius: 8px;

    .end-up {
      color: #333;
      font-size: 12.8px;
      font-weight: bold;
      margin-right: 5px;
    }
  }

  // 获取按钮样式
  .get-now-button {
    position: absolute;
    bottom: 45px;
    left: 50%;
    z-index: 2;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 258px;
    height: 56px;
    text-align: center;
    transform: translateX(-50%) translateZ(0);
    margin-top: 20px;
    cursor: pointer;

    &.disabled {
      opacity: 0.3;
      cursor: not-allowed;
      pointer-events: none;
    }

    .button-bg {
      position: absolute;
      top: 2px;
      left: -10px;
      z-index: -1;
      width: 280px;
      height: 82px;
    }

    .button-text-container {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 100%;
      margin-top: 12px;

      .button-text {
        z-index: 1;
        display: block;
        color: #fff;
        font-size: 20px;
        font-weight: bold;
      }

      .loading-text {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 5px;
      }

      .loading-spinner {
        display: inline-block;
        width: 24px;
        height: 24px;
        border: 3px solid rgb(255 255 255 / 30%);
        border-radius: 50%;
        border-top-color: #fff;
        animation: spin 1s linear infinite;
      }

      .remaining {
        z-index: 1;
        color: #fff;
        font-size: 12px;
        font-weight: normal;
        opacity: 0.9;
      }
    }
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }

    100% {
      transform: rotate(360deg);
    }
  }

  .button-disabled {
    position: absolute;
    bottom: 35px;
    left: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 230px;
    height: 50px;
    background: #b5b5b5;
    transform: translateX(-50%);
    border-radius: 182px;
    border: 2px solid #fff;
    color: #fff;

    .button-text {
      z-index: 1;
      display: block;
      color: #fff;
      font-size: 20px;
      font-weight: bold;
    }
  }

  // 成功信息样式
  .success-info {
    position: absolute;
    bottom: 5px;
    left: 50%;
    z-index: 2;
    width: 100%;
    height: 20px; // 固定高度以容纳轮播
    color: #333;
    font-size: 10px;
    text-align: center;
    transform: translateX(-50%);
    overflow: hidden;

    .success-info-content {
      position: relative;
      width: 100%;
      height: 100%;

      .messages-wrapper {
        position: relative;
        width: 100%;
        height: 100%;
      }

      .message-item {
        position: absolute;
        width: 100%;
        font-size: 10px;
        line-height: 20px;
        text-align: center;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;

        .user-info {
          color: #333;
        }
      }
    }
  }
}

// 添加动画
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.5s ease;
}

.slide-fade-enter-from {
  transform: translateY(100%);
  opacity: 0;
}

.slide-fade-leave-to {
  transform: translateY(-100%);
  opacity: 0;
}

// 使用:deep()让样式穿透v-html插入的内容
:deep(.user-name) {
  position: relative;
  display: inline-block;
  padding: 0 2px;
  color: #d83122;
  font-weight: 600;
  margin-right: 3px;

  &::before,
  &::after {
    content: '';
    position: absolute;
    width: 4px;
    height: 4px;
    border: 1px solid #d83122;
    box-sizing: border-box;
  }

  &::before {
    top: 3px;
    left: -1.5px;
    border-right: none;
    border-bottom: none;
  }

  &::after {
    right: -2px;
    bottom: 4px;
    border-left: none;
    border-top: none;
  }
}

:deep(.account-balance) {
  color: #333;
  font-family: $font-family-sf-ui-display;
  font-weight: normal;
}

:deep(.create-time) {
  color: #333;
  font-family: $font-family-sf-ui-display;
  font-weight: normal;
}
</style>
