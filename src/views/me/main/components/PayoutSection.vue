<template>
  <div class="payout-section">
    <div class="title">{{ t('ME.PAYOUT_SECTION.TITLE') }}</div>
    <div class="subtitle">{{ t('ME.PAYOUT_SECTION.SUBTITLE') }}</div>
    <div class="description">
      {{ t('ME.PAYOUT_SECTION.DESCRIPTION') }}
    </div>
    <van-button
      class="request-payout-btn"
      :loading="requestPayoutLoading"
      @click="handleRequestPayout"
    >
      {{ t('ME.PAYOUT_SECTION.BUTTON') }}
    </van-button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ROUTES } from '@/constants/routes'

const router = useRouter()
const { t } = useI18n()
const requestPayoutLoading = ref(false)

const handleRequestPayout = async () => {
  requestPayoutLoading.value = true
  try {
    await router.push({ name: ROUTES.PAY_OUT })
  } finally {
    requestPayoutLoading.value = false
  }
}
</script>

<style lang="scss" scoped>
.payout-section {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;

  // width: 335px;

  width: 100%;
  height: 210px;
  padding: 20px;

  // background: rgb(255 255 255 / 6%);
  background: $bg-dark-4;
  font-family: $font-family-sf-ui-display;
  text-align: center;

  // background: url('@images/bg_pay out@2x.png') no-repeat center/cover;
  border-radius: 16px;
  margin-bottom: 25px;
  border: 1px solid #3b76ec;

  // &::before {
  //   content: '';
  //   position: absolute;
  //   inset: 0;
  //   padding: 1px;

  //   // border-image: linear-gradient(150deg, #f6e6e5 11%, 241,91,68 93%) 0.5;
  //   background: linear-gradient(104deg, rgb(246 230 229 / 50%) 11%, rgb(241 91 68 / 50%) 93%);
  //   mask:
  //     linear-gradient(#fff 0 0) content-box,
  //     linear-gradient(#fff 0 0);
  //   mask-composite: xor;
  //   mask-composite: exclude;
  //   pointer-events: none;
  //   border-radius: 12px;
  // }

  // &::after {
  //   content: '';
  //   position: absolute;
  //   top: 0;
  //   right: 0;
  //   left: 0;
  //   z-index: 0;
  //   height: 100px;
  //   background: radial-gradient(ellipse at 50% 0%, rgb(67 173 219 / 40%), transparent 45%);
  //   pointer-events: none;
  // }

  .title {
    color: $text-white-0;
    font-size: 18px;
    font-weight: bold;
    line-height: normal;
    margin-bottom: 8px;
  }

  .subtitle {
    color: $text-white-0;
    font-size: 14px;
    font-weight: 500;
    line-height: 16px;
    line-height: normal;
    margin-bottom: 8px;
  }

  .description {
    width: 285px;
    height: 64px;
    color: $text-white-0;
    font-size: 14px;
    font-weight: normal;
    line-height: normal;
    margin-bottom: 16px;
  }

  :deep(.request-payout-btn) {
    position: relative;
    min-width: 142px;
    height: 36px;
    margin: 0 auto;
    padding: 0 10px;
    background: $primary-color;
    color: $text-white-0;
    font-size: 13px;
    font-weight: 500;
    line-height: 36px;
    border: none;
    border-radius: 10px;

    .van-button__content {
      height: 36px;
      line-height: 18px;
    }
  }
}
</style>
