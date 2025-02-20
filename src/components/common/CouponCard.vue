<template>
  <div
    class="coupon-card"
    :class="{
      expired: isExpired,
      active: isActive,
      unselected: isUnselected,
      'is-disabled': disabled
    }"
    @click="handleClick"
  >
    <div class="left-part">
      <div class="type">{{ coupon.displayText }}</div>
      <div class="name">{{ TEXTS.MY_COUPONS.LABELS.COUPON }}</div>
    </div>
    <div class="right-part">
      <div class="account-size">
        <div class="label">{{ TEXTS.MY_COUPONS.LABELS.ACCOUNT_SIZE }}</div>
        <div class="value">
          ${{ coupon.applicableProduct ? formData.balance : coupon.accountSize }}
        </div>
      </div>
      <div class="expire-time">
        <div class="label">{{ TEXTS.MY_COUPONS.LABELS.EXPIRE_TIME }}</div>
        <div class="value">{{ coupon.expirationTime }}</div>
      </div>
    </div>
    <van-icon v-if="isActive" name="success" class="check-icon" />
  </div>
</template>

<script setup>
import { TEXTS } from '@/constants/texts'

const props = defineProps({
  coupon: {
    type: Object,
    required: true
  },
  isExpired: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: false
  },
  isUnselected: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  },
  formData: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['click'])

const handleClick = () => {
  if (!props.disabled) {
    emit('click')
  }
}
</script>

<style lang="scss" scoped>
.coupon-card {
  position: relative;
  display: flex;
  height: 110px;
  background: url('@/assets/images/bg_coupon@2x.png') no-repeat center/cover;
  border-radius: 13px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;

  &.expired {
    filter: grayscale(100%);
  }

  &.unselected {
    opacity: 0.9;
  }

  &.active {
    border: 4px solid $primary-color;
    opacity: 1;

    .check-icon {
      position: absolute;
      right: 0;
      bottom: 0;
      color: $primary-color;
      font-size: 32px;
    }
  }

  &.is-disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
    filter: grayscale(30%);
  }

  .left-part {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 55%;
    padding: 15px 0;

    .type {
      color: #ffe5b4;
      font-family: $font-family-bold;
      font-size: 26px;
      line-height: 37px;
    }

    .name {
      position: absolute;
      bottom: 15px;
      color: $text-white-0;
      font-size: 13px;
      line-height: 15px;
      margin-top: 4px;

      &::before,
      &::after {
        position: absolute;
        top: 50%;
        width: 38px;
        height: 1px;
        content: '';
        background: linear-gradient(
          90deg,
          transparent 0%,
          $text-white-0 20%,
          $text-white-0 80%,
          transparent 100%
        );
      }

      &::before {
        right: calc(100% + 8px);
        transform: scaleX(-1);
      }

      &::after {
        left: calc(100% + 8px);
      }
    }
  }

  .right-part {
    display: flex;
    flex-direction: column;
    justify-content: center;
    flex: 1;
    padding: 15px 20px;

    .account-size,
    .expire-time {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 2px;
      margin-bottom: 10px;

      .label {
        color: rgb(255 255 255 / 80%);
        font-size: 10px;
        line-height: 13px;
      }

      .value {
        color: $text-white-0;
        font-size: 10px;
        line-height: 13px;
        text-align: center;
        white-space: nowrap;
      }
    }

    .account-size {
      display: flex;
      align-items: center;
      gap: 5px;

      .value {
        font-family: $font-family-bold;
        font-size: 16px;
        line-height: 19px;
      }
    }

    .expire-time {
      margin-bottom: 0;
    }
  }
}
</style>
