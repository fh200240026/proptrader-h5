<template>
  <div class="account-card">
    <!-- 账户卡片内容 -->
    <div class="account-content">
      <div class="account-title">{{ t('PAY_LATER.ACCOUNT') }}</div>
      <div class="account-amount">
        <span class="currency">$</span>
        <!-- <span class="value">{{ payLaterStore.payLaterData.accountBalance }}</span> -->
        <span class="value">2,000</span>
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
import { ref, onBeforeUnmount, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePayLaterStore } from '@/stores/pay-later'

const { t } = useI18n()
const payLaterStore = usePayLaterStore()

// 组件挂载时初始化
onMounted(() => {
  // 父组件统一调用数据获取
})

// 组件卸载前清理
onBeforeUnmount(() => {
  // 清理相关资源
})
</script>

<style lang="scss" scoped>
.account-card {
  position: relative;
  width: 100%;
  height: 330px;
  margin-top: 0;
  overflow: hidden;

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
    bottom: 20px;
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
</style>
