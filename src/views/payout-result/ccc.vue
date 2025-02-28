<template>
  <div class="content">
    <van-button class="proceed-btn" type="primary" block @click="handleProceed">
      {{ t('PAYOUT_RESULT.COMPLETED.PROCEED_BTN') }}
    </van-button>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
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
      width: 80px;
      height: 71px;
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
    width: 272px;
    text-align: center;
    margin-bottom: 60px;

    p {
      margin: 0;
      color: #fff;
      font-family: $font-family-sf;
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
      text-align: center;
      letter-spacing: 0;

      :deep(.highlight) {
        color: #00d45d;
        font-family: $font-family-sf-bold;
        font-size: 14px;
        font-weight: 700;
      }
    }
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
