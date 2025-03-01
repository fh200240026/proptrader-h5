<template>
  <div class="test-pay">
    <div class="pay-container">
      <div class="amount-section">
        <div class="amount-label">支付金额</div>
        <div class="amount">{{ amount }}U</div>
      </div>
      <div class="order-info">
        <div class="order-item">
          <span class="label">订单号：</span>
          <span class="value">{{ proformaNo }}</span>
        </div>
        <div class="order-item">
          <span class="label">商户名称：</span>
          <span class="value">Prop Trader</span>
        </div>
      </div>
      <div class="action-section">
        <van-button
          class="pay-btn"
          type="primary"
          block
          :loading="loading"
          @click="handlePayConfirm"
        >
          确认支付
        </van-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { showToast } from 'vant'

const route = useRoute()
const loading = ref(false)

// 从URL参数中获取支付金额和订单号
const amount = ref(route.query.amount || '100')
const proformaNo = ref(route.query.proformaNo || '12345')
const returnUrl = ref(route.query.returnUrl || 'https://test.rosygray.com/#/payout-result')

const handlePayConfirm = async () => {
  loading.value = true
  try {
    // 模拟支付处理延迟
    await new Promise(resolve => setTimeout(resolve, 1500))

    // 随机模拟支付成功或失败
    const isSuccess = Math.random() > 0.5

    // 构建跳转URL
    const redirectUrl = `${returnUrl.value}?proformaNo=${proformaNo.value}`

    // 跳转到结果页
    window.location.href = redirectUrl
  } catch (error) {
    showToast('支付处理失败，请重试')
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
.test-pay {
  min-height: 100vh;
  background-color: #f7f7f7;
  padding: 20px;

  .pay-container {
    padding: 24px;
    background: #fff;
    border-radius: 12px;

    .amount-section {
      text-align: center;
      margin-bottom: 32px;

      .amount-label {
        color: #666;
        font-size: 14px;
        margin-bottom: 8px;
      }

      .amount {
        color: #333;
        font-size: 32px;
        font-weight: bold;
      }
    }

    .order-info {
      margin-bottom: 32px;

      .order-item {
        display: flex;
        margin-bottom: 12px;
        font-size: 14px;

        .label {
          width: 80px;
          color: #666;
        }

        .value {
          flex: 1;
          color: #333;
        }
      }
    }

    .action-section {
      .pay-btn {
        height: 44px;
        border-radius: 22px;
        font-size: 16px;
      }
    }
  }
}
</style>
