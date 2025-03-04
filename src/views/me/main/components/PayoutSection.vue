<template>
  <div class="payout-section" v-pseudo-class:before="'gradient-border-1'">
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
  display: flex;
  flex-direction: column;
  align-items: center;

  // width: 335px;

  width: 100%;
  height: 210px;
  padding: 20px;

  // background: url('@images/bg_pay out@2x.png') no-repeat center/cover;
  background: $bg-dark-10;
  border-radius: 16px;
  margin-bottom: 25px;
  text-align: center;

  .title {
    color: $text-white-0;
    font-family: $font-family-bold;
    font-size: 18px;
    line-height: 22px;
    margin-bottom: 8px;
  }

  .subtitle {
    color: $text-white-0;
    font-family: $font-family-bold;
    font-size: 14px;
    line-height: 16px;
    margin-bottom: 8px;
  }

  .description {
    width: 295px;
    height: 64px;
    color: $text-white-0;
    font-size: 14px;
    line-height: 16px;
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
    font-family: $font-family-bold;
    font-size: 14px;
    line-height: 36px;
    border: none;
    border-radius: 22px;

    .van-button__content {
      height: 36px;
      line-height: 18px;
    }
  }
}
</style>
