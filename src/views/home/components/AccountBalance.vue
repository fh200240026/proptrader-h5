<template>
  <div class="account-balance">
    <h3 class="title">Vebson Prop Challenge</h3>
    <div class="subtitle">Trading Conditions</div>

    <!-- 账户余额选项 -->
    <div class="balance-grid">
      <div class="balance-item" v-for="amount in amounts" :key="amount">
        <div class="amount">{{ amount }} USD</div>
        <div class="tag" v-if="amount === '5000'">Buy one Get one Free</div>
      </div>
    </div>

    <!-- 步骤说明 -->
    <div class="steps">
      <div class="step-item">
        <div class="step-header">
          <span class="step-title">STEP 01</span>
          <span class="step-subtitle">Challenge Phase</span>
        </div>
        <div class="step-price">
          <span class="original">$48</span>
          <span class="current">$33.6</span>
          <span class="tag">Buy one Get one Free</span>
        </div>
      </div>

      <div class="step-item">
        <div class="step-header">
          <span class="step-title">STEP 02</span>
          <span class="step-subtitle">Evaluation Phase</span>
        </div>
        <div class="step-price">
          <span class="current">Free</span>
        </div>
      </div>

      <div class="step-item">
        <div class="step-header">
          <span class="step-title">STEP 03</span>
          <span class="step-subtitle">Become A Prop Challenger</span>
        </div>
        <div class="step-price">
          <span class="current">Refundable</span>
        </div>
      </div>
    </div>

    <van-button type="primary" block class="start-btn">Start Challenge</van-button>
  </div>
</template>

<script setup>
const amounts = ['5000', '10000', '25000', '50000', '100000', '200000']
</script>

<style lang="scss" scoped>
.account-balance {
  padding: 16px;

  .title {
    color: #fff;
    font-size: 18px;
    margin: 0;
  }

  .subtitle {
    color: #8f959e;
    font-size: 14px;
    margin: 8px 0 16px;
  }

  .balance-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    margin-bottom: 24px;

    .balance-item {
      background: rgb(255 255 255 / 5%);
      border-radius: 12px;
      padding: 16px;
      text-align: center;

      .amount {
        color: #fff;
        font-size: 16px;
        font-weight: bold;
      }

      .tag {
        color: #ff6b35;
        font-size: 12px;
        margin-top: 4px;
      }
    }
  }

  .steps {
    .step-item {
      background: rgb(255 255 255 / 5%);
      border-radius: 12px;
      padding: 16px;
      margin-bottom: 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;

      .step-header {
        .step-title {
          color: #ff6b35;
          font-size: 14px;
          margin-right: 8px;
        }

        .step-subtitle {
          color: #fff;
          font-size: 14px;
        }
      }

      .step-price {
        .original {
          color: #8f959e;
          text-decoration: line-through;
          margin-right: 8px;
        }

        .current {
          color: #fff;
          font-weight: bold;
        }

        .tag {
          color: #ff6b35;
          font-size: 12px;
          margin-left: 8px;
        }
      }
    }
  }

  .start-btn {
    margin-top: 24px;
    background: #ff6b35;
    border: none;
    border-radius: 8px;
  }
}
</style>
