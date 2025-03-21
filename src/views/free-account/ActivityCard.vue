<template>
  <div class="account-card">
    <div class="account-value">
      <span class="label">{{ t('FREE_ACCOUNT.ACCOUNT') }}</span>
      <span class="unit">$</span>
      <span class="value">500</span>
    </div>

    <div class="account-features">
      <div class="feature-item">
        <span class="dot"></span>
        <span class="text">{{ t('FREE_ACCOUNT.TWO_STEP') }}</span>
      </div>
      <div class="feature-item">
        <span class="dot"></span>
        <span class="text">{{ t('FREE_ACCOUNT.VALID_DAYS') }}</span>
      </div>
      <div class="feature-item">
        <span class="dot"></span>
        <span class="text">{{ t('FREE_ACCOUNT.UP_TO') }}</span>
      </div>
      <div class="feature-item">
        <span class="dot"></span>
        <span class="text">{{ t('FREE_ACCOUNT.ONE_WITHDRAWAL') }}</span>
      </div>
    </div>

    <div class="gift-icon"></div>

    <!-- 时间段区域 -->
    <div class="time-slots-container">
      <div class="time-slots">
        <div
          class="time-slot"
          :class="{ active: currentTimeSlot === 0, closed: timeSlotStatus[0] === 'Closed' }"
        >
          <div class="time">10:00-11:00</div>
          <div class="status">{{ timeSlotStatus[0] }}</div>
        </div>
        <div
          class="time-slot"
          :class="{ active: currentTimeSlot === 1, closed: timeSlotStatus[1] === 'Closed' }"
        >
          <div class="time">14:00-15:00</div>
          <div class="status">{{ timeSlotStatus[1] }}</div>
        </div>
        <div
          class="time-slot"
          :class="{ active: currentTimeSlot === 2, closed: timeSlotStatus[2] === 'Closed' }"
        >
          <div class="time">20:00-21:00</div>
          <div class="status">{{ timeSlotStatus[2] }}</div>
        </div>
      </div>
    </div>

    <!-- 倒计时部分 -->
    <div class="countdown">
      <span class="end-up">{{ t('FREE_ACCOUNT.END_UP') }}</span>
      <Countdown :time="3615" :enable-flip="true" @end="handleCountdownEnd" />
    </div>

    <!-- 获取按钮 -->
    <div class="get-now-button" @click="handleGetNow">
      <img
        class="button-bg"
        src="@/assets/images/free-account/free-account-btn-get-now@2x.png"
        alt=""
      />
      <div class="button-text-container">
        <span class="button-text">{{ t('FREE_ACCOUNT.GET_NOW') }}</span>
        <span class="remaining">{{ t('FREE_ACCOUNT.REMAINING') }}: {{ remainingAccounts }}</span>
      </div>
    </div>

    <!-- 获取成功信息 -->
    <div class="success-info" v-if="lastSuccessInfo">
      {{ lastSuccessInfo }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import Countdown from './Countdown.vue'

const { t } = useI18n()

// 时间段状态
const timeSlotStatus = ref(['Closed', 'OnGoing', 'Not started'])
const currentTimeSlot = ref(1) // 当前激活的时间段（14:00-15:00）

// 剩余账户数量
const remainingAccounts = ref(200)

// 上一个成功获取账户的信息
const lastSuccessInfo = ref('Clare lu Gets a $500 Funded Account 2025/2/25')

// 获取按钮点击事件
const handleGetNow = () => {
  console.log('Get Now clicked')
  // 实际逻辑需要调用API
}

// 倒计时结束回调
const handleCountdownEnd = () => {
  console.log('倒计时结束')
  // 向父组件通知倒计时结束
  emit('countdownEnd')
}

// 定义事件
const emit = defineEmits(['countdownEnd', 'getNow'])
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
      margin: 4px 5px 0;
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
    width: 170px;
    margin: 10px 0 0 20px;

    .feature-item {
      display: flex;
      align-items: center;
      height: 20px;
      min-width: 60px;
      max-width: 100px;
      margin: 0 4px;

      .dot {
        width: 4px;
        height: 4px;
        background-color: #fff;
        border-radius: 50%;
        margin-right: 4px;
      }

      .text {
        color: #fff;
        font-size: 10px;
        font-weight: 500;
        line-height: 20px;
      }
    }
  }

  .gift-icon {
    position: absolute;
    top: 30px;
    right: 30px;
    width: 100px;
    height: 100px;
    background: url('@/assets/images/gift-ribbon.png') no-repeat center;
    background-size: contain;
  }

  // 时间段容器和样式
  .time-slots-container {
    position: absolute;
    top: 170px;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    padding: 0 10px;
    border-radius: 12px;
  }

  .time-slots {
    display: flex;
    justify-content: space-between;

    .time-slot {
      display: flex;
      flex-direction: column;
      align-items: center;
      flex: 1;
      padding: 8px 4px;
      text-align: center;
      border-radius: 8px;

      .time {
        color: #333;
        font-size: 15px;
        font-weight: bold;
      }

      .status {
        display: flex;
        justify-content: center;
        align-items: center;
        color: #333;
        font-size: 13px;
        font-weight: normal;
        line-height: normal;
        margin-top: 4px;
      }

      &.active {
        .status {
          width: 82px;
          height: 24px;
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
    top: 235px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    margin: 0 auto;
    padding: 8px 15px;
    margin-top: 0;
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
    transform: translateX(-50%);
    margin-top: 20px;
    will-change: transform;

    &:active {
      opacity: 0.9;
    }

    .button-bg {
      position: absolute;
      top: 2px;
      left: -10px;
      z-index: -1;
      width: 280px;
      height: 82px;

      &:active {
        transform: scale(0.98);
        opacity: 0.9;
      }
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
      margin-top: 12px;

      .button-text {
        z-index: 1;
        display: block;
        color: #fff;
        font-size: 20px;
        font-weight: bold;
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

  // 成功信息样式
  .success-info {
    position: absolute;
    bottom: 5px;
    left: 50%;
    z-index: 2;
    width: 100%;
    color: #333;
    font-size: 10px;
    text-align: center;
    transform: translateX(-50%);
    margin-top: 15px;
  }
}
</style>
