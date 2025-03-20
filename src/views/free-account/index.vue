<template>
  <div class="free-account">
    <!-- 背景图片 -->

    <div class="free-account-container">
      <img
        class="background-image"
        src="@/assets/images/free-account/free-account-background@2x.png"
        alt=""
      />
      <!-- 顶部标题 -->
      <!-- <h1 class="page-title">{{ t('FREE_ACCOUNT.TITLE') }}</h1> -->

      <!-- 上半部分：活动卡片 -->
      <div class="account-card">
        <div class="account-value">
          <!-- <span class="label">{{ t('FREE_ACCOUNT.ACCOUNT') }}</span>
          <span class="value">500</span> -->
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
          <Countdown :time="36010" :enable-flip="true" @end="handleCountdownEnd" />
        </div>

        <!-- 获取按钮 -->
        <div class="get-now-button" @click="handleGetNow">
          <span class="button-text">{{ t('FREE_ACCOUNT.GET_NOW') }}</span>
          <span class="remaining">{{ t('FREE_ACCOUNT.REMAINING') }}: {{ remainingAccounts }}</span>
        </div>

        <!-- 获取成功信息 -->
        <div class="success-info" v-if="lastSuccessInfo">
          {{ lastSuccessInfo }}
        </div>
      </div>

      <!-- 中间按钮 -->
      <!-- <div class="radeem-button" @click="handleRadeem">
        {{ t('FREE_ACCOUNT.RADEEM_NOW') }}
      </div> -->

      <!-- 下半部分：好友助力区域 -->
      <div class="invite-section">
        <!-- 账户信息 -->
        <div class="account-info">
          <div class="account-text">
            <span class="label">{{ t('FREE_ACCOUNT.ACCOUNT_LABEL') }}:</span>
            <span class="value">500</span>
          </div>
          <div class="note">{{ t('FREE_ACCOUNT.NO_WAIT_NOTE') }}</div>
        </div>

        <!-- 邀请按钮 -->
        <div class="invite-button-container">
          <div class="invite-button" @click="handleInvite">
            {{ t('FREE_ACCOUNT.INVITE_FRIENDS') }}
          </div>
        </div>

        <!-- 好友支持列表 -->
        <div class="friends-support">
          <div class="support-title">{{ t('FREE_ACCOUNT.FRIENDS_SUPPORT_LIST') }}</div>

          <div class="support-progress">
            <div class="progress-bar">
              <div class="progress" :style="{ width: `${progressPercentage}%` }"></div>
              <span class="mark" v-for="i in 3" :key="i" :style="{ left: `${i * 33}%` }"></span>
            </div>
            <div class="progress-labels">
              <span class="label" style="left: 0">0</span>
              <span class="label" style="left: 33%">1</span>
              <span class="label" style="left: 67%">2</span>
              <span class="label" style="right: 0">3</span>
            </div>
            <div class="progress-value">500</div>
          </div>

          <!-- 好友列表 -->
          <div class="friends-list">
            <div class="friend-item" v-for="(friend, index) in friendsList" :key="index">
              <div class="phone">{{ friend.phone }}</div>
              <div class="status">{{ friend.status }}</div>
              <div class="date">{{ friend.date }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import Countdown from '@/components/common/Countdown.vue'

const { t } = useI18n()

// 时间段状态
const timeSlotStatus = ref(['Closed', 'OnGoing', 'Not started'])
const currentTimeSlot = ref(1) // 当前激活的时间段（14:00-15:00）

// 倒计时相关
const countdownTime = ref({
  hours: 21,
  minutes: 17,
  seconds: 33
})

// 用于显示的倒计时数字
const countdownDisplay = computed(() => {
  const { hours, minutes, seconds } = countdownTime.value
  return {
    hoursFirst: Math.floor(hours / 10),
    hoursSecond: hours % 10,
    minutesFirst: Math.floor(minutes / 10),
    minutesSecond: minutes % 10,
    secondsFirst: Math.floor(seconds / 10),
    secondsSecond: seconds % 10
  }
})

// 数字元素引用
const hoursFirstDigit = ref(null)
const hoursSecondDigit = ref(null)
const minutesFirstDigit = ref(null)
const minutesSecondDigit = ref(null)
const secondsFirstDigit = ref(null)
const secondsSecondDigit = ref(null)

// 翻页动画效果
const flipDigit = element => {
  if (!element) return

  gsap.to(element, {
    rotateX: -180,
    duration: 0.3,
    onComplete: () => {
      gsap.set(element, { rotateX: 0 })
    }
  })
}

// 更新倒计时
const updateCountdown = () => {
  const prevTime = { ...countdownTime.value }
  const { hours, minutes, seconds } = countdownTime.value

  if (seconds > 0) {
    countdownTime.value.seconds = seconds - 1
  } else {
    countdownTime.value.seconds = 59
    if (minutes > 0) {
      countdownTime.value.minutes = minutes - 1
    } else {
      countdownTime.value.minutes = 59
      if (hours > 0) {
        countdownTime.value.hours = hours - 1
      } else {
        clearInterval(timer)
        return
      }
    }
  }

  // 检查每个位置的数字是否发生变化，如果变化则触发翻转动画
  const newTime = countdownTime.value

  // 检查小时的变化
  if (Math.floor(prevTime.hours / 10) !== Math.floor(newTime.hours / 10)) {
    flipDigit(hoursFirstDigit.value)
  }
  if (prevTime.hours % 10 !== newTime.hours % 10) {
    flipDigit(hoursSecondDigit.value)
  }

  // 检查分钟的变化
  if (Math.floor(prevTime.minutes / 10) !== Math.floor(newTime.minutes / 10)) {
    flipDigit(minutesFirstDigit.value)
  }
  if (prevTime.minutes % 10 !== newTime.minutes % 10) {
    flipDigit(minutesSecondDigit.value)
  }

  // 检查秒数的变化
  if (Math.floor(prevTime.seconds / 10) !== Math.floor(newTime.seconds / 10)) {
    flipDigit(secondsFirstDigit.value)
  }
  if (prevTime.seconds % 10 !== newTime.seconds % 10) {
    flipDigit(secondsSecondDigit.value)
  }
}

let timer = null

// 剩余账户数量
const remainingAccounts = ref(200)

// 上一个成功获取账户的信息
const lastSuccessInfo = ref('Clare lu Gets a $500 Funded Account 2025/2/25')

// 好友邀请进度
const invitedFriends = ref(2)
const progressPercentage = computed(() => (invitedFriends.value / 3) * 100)

// 好友列表
const friendsList = ref([
  { phone: '782****8399', status: 'Enabling Success', date: '02/03/2025' },
  { phone: '782****8399', status: 'Waiting for KYC', date: '02/03/2025' }
])

// 获取按钮点击事件
const handleGetNow = () => {
  console.log('Get Now clicked')
  // 实际逻辑需要调用API
}

// 兑换按钮点击事件
const handleRadeem = () => {
  console.log('Radeem Now clicked')
  // 实际逻辑需要调用API
}

// 邀请按钮点击事件
const handleInvite = () => {
  console.log('Invite Friends clicked')
  // 实际逻辑需要调用API，如分享功能
}

// 模拟获取活动数据
const fetchActivityData = () => {
  // 这里应该是调用API获取数据
  // 模拟数据已在上面定义
}

// 倒计时结束回调
const handleCountdownEnd = () => {
  console.log('倒计时结束')
}

onMounted(() => {
  fetchActivityData()
  timer = setInterval(updateCountdown, 1000)
})

onBeforeUnmount(() => {
  if (timer) {
    clearInterval(timer)
  }
})
</script>

<style lang="scss" scoped>
.free-account {
  position: relative;
  height: 100%;
  overflow: hidden;
  font-family: $font-family-sf-ui;

  * {
    font-family: $font-family-sf-ui;
  }

  //   .scroll-wrapper {
  //     position: absolute;
  //     z-index: 1;
  //     inset: 0;
  //     overflow: hidden auto;
  //     -webkit-overflow-scrolling: touch;
  //     overscroll-behavior: none;
  //     scroll-behavior: auto;
  //     padding-bottom: calc(env(safe-area-inset-bottom) + 45px);

  //     &::-webkit-scrollbar {
  //       display: none;
  //     }
  //   }

  //   .scroll-content {
  //     min-height: 100%;
  //     padding-bottom: 25px;
  //     overscroll-behavior: none;
  //     position: relative;
  //     z-index: 1;

  //     // 背景图片
  //     .background-image {
  //       position: absolute;
  //       top: 0;
  //       left: 0;
  //       z-index: 0;
  //       width: 100%;
  //       object-fit: contain;
  //     }
  //   }

  .free-account-container {
    position: relative;
    z-index: 1;
    width: 100%;
    min-height: 100%;
    padding: 20px;
    overflow: hidden auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: none;
    scroll-behavior: auto;
    padding-bottom: calc(env(safe-area-inset-bottom) + 45px);

    // 背景图片
    .background-image {
      position: absolute;
      top: 0;
      left: 0;
      z-index: 0;
      width: 100%;
      object-fit: contain;
    }
  }

  .page-title {
    margin: 10px 0 20px;
    color: #fff;
    font-size: 36px;
    font-weight: 800;
    text-align: center;
    text-shadow: 2px 2px 4px rgb(0 0 0 / 30%);
    -webkit-text-stroke: 2px #fff;
  }

  // 账户卡片样式
  .account-card {
    position: absolute;
    top: 180px;
    left: 16px;
    width: 346px;
    height: 300px;
    margin: 0 auto;
    padding: 20px;

    // background: rgb(red, 55%);
    border-radius: 24px;
    overflow: hidden;

    // box-shadow: 0 10px 20px rgb(0 0 0 / 20%);
    margin-bottom: 15px;

    // &::before {
    //   position: absolute;
    //   right: 0;
    //   bottom: 0;
    //   left: 0;
    //   z-index: 1;
    //   height: 60px;
    //   background: rgb(255 255 255 / 15%);
    //   content: '';
    //   backdrop-filter: blur(5px);
    // }

    .account-value {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      height: 15px;

      .label {
        color: #fff;
        font-size: 28px;
        font-weight: 500;
      }

      .value {
        color: #fff;
        font-size: 80px;
        font-weight: 700;
        line-height: 1;
      }
    }

    .account-features {
      display: flex;
      flex-wrap: wrap;
      width: 170px;
      margin: 10px 0 0 20px;

      .feature-item {
        display: flex;
        align-items: center;
        height: 22px;
        min-width: 60px;
        max-width: 100px;
        margin: 0 4px;

        .dot {
          width: 4px;
          height: 4px;
          background-color: #fff;
          border-radius: 50%;
          margin-right: 2px;
        }

        .text {
          color: #fff;
          font-size: 10px;
          font-weight: 500;
          line-height: 22px;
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
      margin-top: 20px;

      //   background: rgb(255 223 226 / 70%);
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
          //   background-color: #f33;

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
      display: flex;
      justify-content: center;
      align-items: center;
      margin-top: 0;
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
      bottom: 32px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 2;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      width: 258px;
      height: 56px;
      padding: 12px;
      background: linear-gradient(90deg, #f39, #f93);
      text-align: center;
      margin-top: 20px;
      border-radius: 30px;
      box-shadow: 0 5px 15px rgb(0 0 0 / 20%);
      line-height: 1.2;
      will-change: transform;

      &:active {
        opacity: 0.8;
      }

      .button-text {
        display: block;
        color: #fff;
        font-size: 20px;
        font-weight: bold;
      }

      .remaining {
        color: #fff;
        font-size: 12px;
        font-weight: normal;
        opacity: 0.9;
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

  // 兑换按钮样式
  .radeem-button {
    margin: 15px 0;
    padding: 15px;
    color: #f60;
    font-size: 18px;
    font-weight: 600;
    text-align: center;
    background-color: rgb(255 255 255 / 90%);
    border-radius: 30px;
    box-shadow: 0 5px 15px rgb(0 0 0 / 10%);
  }

  // 邀请部分样式
  .invite-section {
    position: absolute;
    top: 490px;
    left: 16px;
    width: 345px;
    height: 282px;
    padding: 20px;

    // background-color: rgb(#ccc, 55%);
    border-radius: 24px;
    margin-bottom: 20px;
    overflow: hidden auto;

    .account-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;

      .account-text {
        .label {
          color: #333;
          font-size: 18px;
        }

        .value {
          color: #f36;
          font-size: 28px;
          font-weight: 700;
          margin-left: 5px;
        }
      }

      .note {
        color: #333;
        font-size: 10px;
      }
    }

    .invite-button-container {
      display: flex;
      justify-content: flex-end;
    }

    .invite-button {
      display: inline-block;
      padding: 12px 20px;
      background: linear-gradient(90deg, #f60, #f90);
      color: #fff;
      font-size: 16px;
      font-weight: 600;
      text-align: center;
      border-radius: 30px;
      margin-bottom: 20px;
      box-shadow: 0 5px 15px rgb(255 102 0 / 30%);
    }

    .friends-support {
      .support-title {
        color: #333;
        font-size: 16px;
        font-weight: 500;
        margin-bottom: 15px;
      }

      .support-progress {
        position: relative;
        margin-bottom: 30px;

        .progress-bar {
          position: relative;
          height: 8px;
          background: #fff4ee;
          border-radius: 4px;
          overflow: hidden;

          .progress {
            position: absolute;
            top: 0;
            left: 0;
            height: 100%;
            background: linear-gradient(90deg, #ffb623 1%, #ff3d20 100%);
            border-radius: 4px;
            transition: width 0.3s ease;
          }

          .mark {
            position: absolute;
            top: 0;
            z-index: 1;
            width: 2px;
            height: 8px;
            background-color: #fff;
          }
        }

        .progress-labels {
          position: relative;
          height: 20px;

          .label {
            position: absolute;
            top: 5px;
            transform: translateX(-50%);
            color: #666;
            font-size: 12px;

            &:first-child,
            &:last-child {
              transform: none;
            }
          }
        }

        .progress-value {
          position: absolute;
          top: -15px;
          right: 0;
          padding: 2px 10px;
          color: #fff;
          font-size: 14px;
          font-weight: 600;
          background-color: #f60;
          border-radius: 12px;
        }
      }

      .friends-list {
        .friend-item {
          display: flex;
          justify-content: space-between;
          padding: 12px 0;
          border-bottom: 1px solid #eee;

          &:last-child {
            border-bottom: none;
          }

          .phone,
          .status,
          .date {
            color: #666;
            font-size: 14px;
          }

          .status {
            color: #f60;
          }
        }
      }
    }
  }
}
</style>
