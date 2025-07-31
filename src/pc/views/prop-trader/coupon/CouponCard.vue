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
        <div class="right-con">
          <div class="account-size">
            <div class="label">{{ t('MY_COUPONS.LABELS.ACCOUNT_SIZE') }}</div>
            <div class="value" :class="{ 'multiple-values': isMultipleValues }">
              <template v-if="displayAccountSizes.length > 0">
                <div
                  v-for="(size, index) in displayAccountSizes"
                  :key="index"
                  class="multiple-item"
                >
                  ${{ size }}
                </div>
              </template>
              <template v-else>${{ coupon.accountSize }}</template>
            </div>
          </div>
          <div class="expire-time">
            <div class="label">{{ t('MY_COUPONS.LABELS.EXPIRE_TIME') }}</div>
            <div class="value">{{ coupon.expirationTime }}</div>
          </div>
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
  font-size: 1.04vw;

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
      font-size: 3.129em;
      font-weight: 700;
      text-align: center;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      font-style: normal;
      line-height: normal;
    }

    .name {
      position: absolute;
      bottom: 2em;
      color: $text-blue-color;
      font-size: 1em;
      line-height: 1.5;
      margin-top: 4px;
      opacity: 0.4;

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
          $text-blue-color 20%,
          $text-blue-color 80%,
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
    justify-content: center;
    flex-direction: column;
    align-items: center;
    flex: 1;
    padding: 15px 20px;
    .right-con {
      display: inline-block;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .account-size,
    .expire-time {
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 2px;
      font-size: 1em;
      width: 8.3em;
      line-height: 1.5;
      margin-bottom: 0.3em;

      .label {
        color: rgb(255 255 255 / 50%);
        font-size: 0.6em;
        line-height: 1.5;
      }

      .value {
        font-size: 0.81em;
        color: $text-white-0;
        white-space: nowrap;
        font-family: Poppins;
        font-weight: 600;
        font-style: SemiBold;
        line-height: 1.5;
        letter-spacing: 0%;
        vertical-align: middle;
        margin-bottom: 0.3em;
      }
    }

    .account-size {
      display: flex;
      gap: 5px;

      .value {
        &.multiple-values {
          width: 100%;
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;

          .multiple-item {
            width: calc(50% - 1em);
            display: inline-block;
            margin-right: 2.5px;
          }
        }
      }
    }

    .expire-time {
      margin-bottom: 0;
    }
  }
}
</style>
