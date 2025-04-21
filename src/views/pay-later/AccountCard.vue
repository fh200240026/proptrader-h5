<template>
  <div class="account-card">
    <!-- 通知栏 -->
    <div class="notification-bar">
      <img
        src="@/assets/images/pay-later/pay-later-claim-time-log-icon@2x.png"
        alt=""
        class="icon"
      />
      <div class="success-info">
        <div class="success-info-content">
          <transition-group name="slide-fade" tag="div" class="messages-wrapper">
            <div
              v-for="(logItem, index) in displayLogList"
              :key="index"
              class="message-item"
              v-show="currentLogIndex === index"
            >
              <div class="message-text" v-html="logItem.html"></div>
              <div class="message-date">{{ logItem.date }}</div>
            </div>
          </transition-group>
        </div>
      </div>
    </div>

    <!-- 账户卡片内容 -->
    <div class="account-content">
      <div class="account-title">{{ t('PAY_LATER.ACCOUNT') }}</div>
      <div class="account-amount">
        <span class="currency">$</span>
        <span class="value">{{ formatAccountBalance(selectedAccountSize) }}</span>
      </div>

      <div class="account-features">
        <!-- 第一行：三个特性 -->
        <div class="row">
          <div class="feature-item">
            <img
              class="check-icon"
              src="@/assets/images/pay-later/pay-later-check-icon@2x.png"
              alt=""
            />
            <span class="text">{{ t('PAY_LATER.TWO_STEP') }}</span>
          </div>
          <div class="feature-item">
            <img
              class="check-icon"
              src="@/assets/images/pay-later/pay-later-check-icon@2x.png"
              alt=""
            />
            <span class="text">{{ t('PAY_LATER.VALID_DAYS') }}</span>
          </div>
          <div class="feature-item">
            <img
              class="check-icon"
              src="@/assets/images/pay-later/pay-later-check-icon@2x.png"
              alt=""
            />
            <span class="text">{{ t('PAY_LATER.CLAIM_FOR_FREE') }}</span>
          </div>
        </div>
        <!-- 第二行：一个特性 -->
        <div class="row">
          <div class="feature-item">
            <img
              class="check-icon"
              src="@/assets/images/pay-later/pay-later-check-icon@2x.png"
              alt=""
            />
            <span class="text">{{ t('PAY_LATER.COMPLETE_STEP') }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onBeforeUnmount, onMounted, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePayLaterStore } from '@/stores/pay-later'

const { t } = useI18n()
const payLaterStore = usePayLaterStore()

// 格式化账户余额，添加千位分隔符
const formatAccountBalance = balance => {
  return balance ? balance.toLocaleString() : ''
}

// 获取领取记录状态
const displayLogList = ref([])
const currentLogIndex = ref(0)
let logRotationTimer = null

// 计算属性：当前选中的账户规模
const selectedAccountSize = computed(() => {
  return payLaterStore.payLaterData.selectedAccountSize || payLaterStore.payLaterData.accountBalance
})

// 格式化领取记录文本
const formatGiveLogText = log => {
  // 格式化日期，只显示年月日
  const date = new Date(log.createTime)
  const formattedDate = `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`

  // 获取翻译文本
  const text = t('PAY_LATER.LOG_TEXT', {
    username: log.vebsonUserName,
    balance: `$${formatAccountBalance(log.accountBalance)}`,
    date: formattedDate
  })

  // 替换标签为样式标签
  const formattedText = text
    .replace(/\[\[user-name\]\](.*?)\[\[\/user-name\]\]/g, '<span class="user-name">$1</span>')
    .replace(
      /\[\[account-balance\]\](.*?)\[\[\/account-balance\]\]/g,
      '<span class="account-balance">$1</span>'
    )
    .replace(
      /\[\[create-time\]\](.*?)\[\[\/create-time\]\]/g,
      '<span class="create-time">$1</span>'
    )

  return {
    html: formattedText,
    date: formattedDate
  }
}

// 初始化领取记录并开始轮播
const initGiveLogList = async () => {
  try {
    await payLaterStore.fetchPayLaterAccountGiveLogList()

    // 构建显示文本列表
    if (payLaterStore.giveLogList.length > 0) {
      displayLogList.value = payLaterStore.giveLogList.map(item => formatGiveLogText(item))
    }
    // 开始轮播
    startLogRotation()
  } catch (error) {
    console.error('Failed to fetch pay later account give log list:', error)
  }
}

// 开始轮播
const startLogRotation = () => {
  if (displayLogList.value.length <= 1) return

  logRotationTimer = setInterval(() => {
    currentLogIndex.value = (currentLogIndex.value + 1) % displayLogList.value.length
  }, 3000)
}

// 组件挂载时初始化
onMounted(() => {
  // 初始化领取记录
  initGiveLogList()
})

// 组件卸载前清理
onBeforeUnmount(() => {
  if (logRotationTimer) {
    clearInterval(logRotationTimer)
  }
})
</script>

<style lang="scss" scoped>
.account-card {
  position: relative;
  width: 100%;
  height: 330px;
  margin-top: 0;
  overflow: hidden;

  // 通知栏
  .notification-bar {
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    z-index: 3;
    display: flex;
    align-items: center;
    width: 353px;
    height: 23.5px;
    padding: 0 16px;
    background: rgb(0 0 0 / 50%);
    border-radius: 5px;

    .icon {
      width: 14.5px;
      height: 14.5px;
      margin-right: 8px;
    }

    .success-info {
      display: flex;
      align-items: center;
      flex: 1;
      height: 100%;
      overflow: hidden;

      .success-info-content {
        position: relative;
        width: 100%;
        height: 20px;

        .messages-wrapper {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .message-item {
          position: absolute;
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          color: #fff;
          font-size: 10px;
          line-height: 21px;

          .message-text {
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            flex: 1;
          }

          .message-date {
            white-space: nowrap;
            color: #fff;
            margin-left: 8px;
          }
        }
      }
    }
  }

  // 账户卡片内容
  .account-content {
    position: relative;
    z-index: 2;
    width: 100%;
    height: 100%;
  }

  // 账户标题
  .account-title {
    position: absolute;
    top: 75px;
    left: 0;
    width: 100%;
    margin-left: -5px;
    color: #0c1d4d;
    font-size: 20px;
    font-weight: 600;
    line-height: 129%;
    letter-spacing: 0.01em;
    text-align: center;
  }

  // 账户金额
  .account-amount {
    position: absolute;
    top: 90px;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    margin-left: -5px;
    text-align: center;

    .currency {
      color: #0c1d4d;
      font-size: 45px;
      font-weight: 900;
    }

    .value {
      color: #0c1d4d;
      font-size: 45px;
      font-weight: 900;
      line-height: 129%;
      letter-spacing: 0.01em;
    }
  }

  // 账户特性列表
  .account-features {
    position: absolute;
    bottom: 15px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    padding: 0 20px;

    .row {
      display: flex;
      justify-content: flex-start;
      width: 100%;
      max-width: 320px;
      margin-bottom: 10px;

      &:last-child {
        margin-bottom: 0;
      }
    }

    .feature-item {
      display: flex;
      align-items: center;
      margin-right: 24px;
      white-space: nowrap;

      &:last-child {
        margin-right: 0;
      }

      .check-icon {
        width: 13.5px;
        height: 13.5px;
        margin-right: 4px;
        object-fit: contain;
      }

      .text {
        color: #fff;
        font-size: 11px;
        font-weight: 500;
        line-height: 1.2;
        text-shadow: 0 1px 2px rgb(0 0 0 / 30%);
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
  // color: #fff600;
  font-weight: 400;
  margin-right: 3px;
}

:deep(.account-balance) {
  color: #fff;
  font-weight: normal;
}
</style>
