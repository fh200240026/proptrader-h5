<template>
  <div class="payout-success">
    <div class="content">
      <div class="success-icon">
        <svg class="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
          <path class="checkmark-path" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
        </svg>
      </div>
      <div class="success-text">支付成功!</div>
      <div class="description">
        <p>您的订单已支付成功</p>
        <p>我们将尽快处理您的订单</p>
      </div>
      <van-button class="back-btn" type="primary" block @click="handleBack">
        返回账户页面
      </van-button>
    </div>
  </div>
</template>

<script setup>
import { ROUTES } from '@/constants/routes'

const handleBack = () => {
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
.payout-success {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background: $bg-black-1-2;
  min-height: 100vh;

  .content {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    max-width: 335px;
    padding: 40px 20px;
    background: rgb(255 255 255 / 5%);
    border-radius: 20px;
    box-shadow: 0 4px 12px rgb(0 0 0 / 10%);

    .success-icon {
      position: relative;
      width: 80px;
      height: 80px;
      border-radius: 50%;
      background: $primary-color;
      margin-bottom: 24px;

      .checkmark {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 32px;
        height: 32px;
        transform: translate(-50%, -50%);

        .checkmark-path {
          stroke: #fff;
          stroke-width: 4;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-dasharray: 48;
          stroke-dashoffset: 48;
          animation: stroke 0.3s cubic-bezier(0.65, 0, 0.45, 1) forwards;
        }
      }
    }

    .success-text {
      color: #fff;
      font-family: $font-family-sf-bold;
      font-size: 24px;
      font-weight: 700;
      margin-bottom: 16px;
    }

    .description {
      text-align: center;
      margin-bottom: 40px;

      p {
        margin: 0;
        color: rgb(255 255 255 / 60%);
        font-family: $font-family-sf;
        font-size: 14px;
        line-height: 1.6;
      }
    }

    .back-btn {
      width: 100%;
      height: 44px;
      background: $primary-color;
      border: none;
      border-radius: 22px;
      font-family: $font-family-sf-medium;
      font-size: 16px;
      font-weight: 500;

      &:active {
        opacity: 0.9;
      }
    }
  }
}

@keyframes stroke {
  100% {
    stroke-dashoffset: 0;
  }
}
</style>
