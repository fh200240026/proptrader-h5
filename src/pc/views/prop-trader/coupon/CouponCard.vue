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
    <img class="bg-img" src="@/assets/images/bg_coupon_new.png" alt="" />
    <div class="content-part">
      <div class="left-part">
        <div class="type">{{ displayText }}</div>
        <div class="name">{{ t('MY_COUPONS.LABELS.COUPON') }}</div>
      </div>
      <div class="right-part">
        <div class="account-size">
          <div class="label">{{ t('MY_COUPONS.LABELS.ACCOUNT_SIZE') }}</div>
          <div class="value" :class="{ 'multiple-values': isMultipleValues }">
            <template v-if="displayAccountSizes.length > 0">
              <span v-for="(size, index) in displayAccountSizes" :key="index">
                ${{ size }}{{ index < displayAccountSizes.length - 1 ? ',' : '' }}
              </span>
            </template>
            <template v-else>${{ coupon.accountSize }}</template>
          </div>
        </div>
        <div class="expire-time">
          <div class="label">{{ t('MY_COUPONS.LABELS.EXPIRE_TIME') }}</div>
          <div class="value">{{ coupon.expirationTime }}</div>
        </div>
      </div>
      <van-icon v-if="isActive" name="success" class="check-icon" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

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
  }
})

const emit = defineEmits(['click'])

const handleClick = () => {
  if (!props.disabled) {
    emit('click')
  }
}

const displayText = computed(() => {
  if (props.coupon.type === 1) {
    return 'Free'
  }
  // discountRate为0.85时表示15% OFF
  const offPercent = ((1 - (props.coupon.discountRate || 0)) * 100).toFixed(0)
  return `${offPercent}% OFF`
})

const displayAccountSizes = computed(() => {
  if (props.coupon.applicableProduct && typeof props.coupon.applicableProduct === 'string') {
    return props.coupon.applicableProduct.split(',')
  }
  return []
})

const isMultipleValues = computed(() => {
  return displayAccountSizes.value.length > 1
})
</script>

<style lang="scss" scoped>
.coupon-card {
  position: relative;
  // max-width: 450px;
  margin: 0 auto;
  min-height: 100px;
  // height: 110px;
  // background: url('@/assets/images/bg_coupon_new.png') no-repeat center/cover;
  border-radius: 13px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;

  .bg-img {
    width: 100%;
    object-fit: cover;
    position: relative;
    z-index: 1;
  }
  .content-part {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 2;
    display: flex;
  }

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
      background: linear-gradient(105deg, #1900c4 5.36%, #0c005e 86.52%);
      color: $primary-color;
      font-family: Poppins;
      font-size: 31.392px;
      font-weight: 700;
      text-align: center;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      font-style: normal;
      line-height: normal;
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

        &.multiple-values {
          display: flex;
          justify-content: center;
          font-size: 9px;
          line-height: 14px;
          flex-wrap: wrap;
          gap: 2px;
        }
      }
    }

    .expire-time {
      margin-bottom: 0;
    }
  }
}
</style>
