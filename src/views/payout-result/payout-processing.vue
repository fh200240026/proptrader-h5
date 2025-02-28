<template>
  <div class="content">
    <div class="icon-wrapper">
      <img src="@/assets/images/payout-result_processing@2x.png" class="status-icon" />
    </div>
    <div class="status-text">Processing...</div>
    <div class="description">
      <p>The payment is being processed, the</p>
      <p>estimated waiting time is <span class="highlight">30s</span></p>
    </div>
    <div class="tip-box">You may also view the payment status at the order page.</div>
    <van-button class="proceed-btn" type="primary" block @click="handleProceed">
      Proceed Now
    </van-button>
  </div>
</template>

<script setup>
import { ROUTES } from '@/constants/routes'
import { useRouter } from 'vue-router'

const router = useRouter()

const handleProceed = () => {
  window.parent.postMessage(
    {
      type: 'navigation',
      route: ROUTES.ACCOUNT
    },
    '*'
  )
}
</script>

<style lang="scss" scoped>
.content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  max-width: 335px;

  .icon-wrapper {
    margin-bottom: 30px;

    .status-icon {
      width: 95px;
      height: 64px;
    }
  }

  .status-text {
    color: #fff;
    font-family: $font-family-sf-bold;
    font-size: 18px;
    font-weight: 700;
    font-weight: bold;
    text-align: center;
    margin-bottom: 16px;
    line-height: normal;
    letter-spacing: 0;
  }

  .description {
    text-align: center;
    margin-bottom: 18px;

    p {
      margin: 0;
      color: #fff;
      font-family: $font-family-sf;
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
      text-align: center;
      letter-spacing: 0;
    }

    .highlight {
      color: $primary-color;
      font-family: $font-family-sf-bold;
      font-size: 14px;
      font-weight: 700;
    }
  }

  .tip-box {
    min-width: 306px;
    min-height: 24px;
    padding: 8px 12px;
    margin-bottom: 60px;
    background: rgb(255 255 255 / 8%);
    border-radius: 50px;
    color: #fff;
    font-family: $font-family-sf;
    font-size: 10px;
    font-weight: 400;
    line-height: 16px;
    text-align: center;
  }

  .proceed-btn {
    width: 190px;
    height: 44px;
    background: transparent;
    color: $primary-color;
    font-family: $font-family-sf-medium;
    font-size: 16px;
    font-weight: 500;
    border: 1px solid $primary-color;
    border-radius: 22px;

    &:active {
      opacity: 0.9;
    }
  }
}
</style>
