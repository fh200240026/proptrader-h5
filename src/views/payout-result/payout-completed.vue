<template>
  <div class="content">
    <div class="icon-wrapper">
      <img src="@/assets/images/payout-result_completed@2x.png" class="status-icon" />
    </div>
    <div class="status-text">Payment Completed</div>
    <div class="description">
      <p>Congratulations! Payment is successful. You</p>
      <p>will automatically be redirected in <span class="highlight">5s</span></p>
    </div>
    <van-button class="proceed-btn" type="primary" block @click="handleProceed">
      Proceed Now
    </van-button>
  </div>
</template>

<script setup>
import { ROUTES } from '@/constants/routes'
import { useRouter } from 'vue-router'
import { onMounted } from 'vue'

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

onMounted(() => {
  // 5秒后自动跳转
  setTimeout(handleProceed, 5000)
})
</script>

<style lang="scss" scoped>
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

  .icon-wrapper {
    margin-bottom: 24px;

    .status-icon {
      width: 80px;
      height: 80px;
    }
  }

  .status-text {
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
      color: #fff;
      font-family: $font-family-sf;
      font-size: 14px;
      font-weight: bold;
      line-height: 20px;
      text-align: center;
      letter-spacing: 0;
    }

    .highlight {
      color: $primary-color;
    }
  }

  .proceed-btn {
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
</style>
