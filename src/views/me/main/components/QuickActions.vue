<template>
  <div class="quick-actions">
    <div class="action-item" @click="handleCoupons" v-touch>
      <div class="icon-wrapper coupons">
        <img src="@images/icon_my coupons.png" alt="My Coupons" />
      </div>
      <span class="text">{{ t('ME.QUICK_ACTIONS.COUPONS.TITLE') }}</span>
    </div>
    <div class="action-item" @click="handleBilling" v-touch>
      <div class="icon-wrapper billing">
        <img src="@images/icon_my billing@2x.png" alt="My Billing" />
      </div>
      <span class="text">{{ t('ME.QUICK_ACTIONS.BILLING.TITLE') }}</span>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ROUTES } from '@/constants/routes'

const router = useRouter()
const { t } = useI18n()

const handleCoupons = () => {
  router.push({ name: ROUTES.MY_COUPONS })
}

const handleBilling = () => {
  router.push({ name: ROUTES.MY_BILLING })
}
</script>

<style lang="scss" scoped>
.quick-actions {
  display: flex;
  justify-content: center;
  gap: 40px;
  margin: 25px 0;

  .action-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    cursor: pointer;

    .icon-wrapper {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 48px;
      height: 48px;
      border-radius: 50%;

      img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
    }

    .text {
      color: $text-white-0;
      font-family: $font-family-bold;
      font-size: 14px;
      line-height: 16px;
    }
  }
}
</style>
