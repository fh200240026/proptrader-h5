<template>
  <teleport to="body">
    <transition name="fade">
      <div v-if="modelValue" class="reset-account-dialog-overlay" @click.self="handleCancel">
        <div class="reset-account-dialog-content">
          <div class="header">
            <h2 class="title">{{ t('RESET_ACCOUNT.RESET_NOW') }}</h2>
            <div class="close-btn" @click="handleCancel">
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1 1L11 11M1 11L11 1"
                  stroke="white"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
          </div>

          <div class="main-offer">
            <div class="offer-banner">
              <p>{{ t('RESET_ACCOUNT.PAY_DISCOUNT', { percent: '90' }) }}</p>
            </div>
            <div class="price-section">
              <span class="just-text">{{ t('RESET_ACCOUNT.JUST') }}</span>
              <span class="price">{{ resetAmount }}</span>
              <span class="old-price">${{ originalPrice }}</span>
            </div>
            <div class="get-it-button-wrapper">
              <van-button
                class="get-it-btn"
                :loading="loading"
                :disabled="loading"
                @click="handleConfirm"
              >
                {{ t('BUTTONS.GET_IT') }}
              </van-button>
            </div>
          </div>

          <div class="more-value">
            <p>{{ t('RESET_ACCOUNT.MORE_GREAT_VALUE') }}</p>
          </div>

          <div class="product-list">
            <div v-for="(product, index) in otherProducts" :key="index" class="product-card">
              <div class="product-info">
                <div class="product-price">${{ product.price }}</div>
                <div class="product-details">
                  <div>
                    <span class="balance">${{ product.balance }}</span>
                    <span class="profit">{{ product.profit }}</span>
                  </div>
                  <div>
                    <span class="balance-text">{{ t('ACCOUNT_LIST.LABELS.BALANCE') }}</span>
                    <span class="profit-text">{{ t('RESET_ACCOUNT.PROFIT') }}</span>
                  </div>
                </div>
              </div>
              <div class="product-action">
                <div class="product-type">{{ product.type }}</div>
                <van-button class="get-it-btn-small" @click="handleGetOtherProduct">
                  {{ t('BUTTONS.GET_IT') }}
                </van-button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { computed, ref } from 'vue'

const { t } = useI18n()

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  account: {
    type: Object,
    default: null
  },
  loading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'confirm', 'cancel'])

const resetAmount = computed(() => {
  if (!props.account) return '$0.00'
  return `$${props.account.resetPrice}`
})

const originalPrice = computed(() => {
  if (!props.account || !props.account.resetPriceRate || props.account.resetPriceRate === 0) {
    return '0.00'
  }
  const price = props.account.resetPrice / props.account.resetPriceRate
  if (Number.isInteger(price)) {
    return price.toFixed(0)
  }
  return price.toFixed(1)
})

const otherProducts = ref([
  { price: 24, balance: 5000, profit: '80%', type: '2 Step Account' },
  { price: 24, balance: 5000, profit: '80%', type: '2 Step Account' },
  { price: 24, balance: 5000, profit: '80%', type: '2 Step Account' }
])

const handleCancel = () => {
  emit('cancel')
}

const handleConfirm = () => {
  emit('confirm')
}

const handleGetOtherProduct = () => {
  // TODO: Implement logic for getting other products
  console.log('Get other product clicked')
}
</script>

<style lang="scss" scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.reset-account-dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 2000;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  width: 100%;
  height: 100%;
  background-color: rgb(0 0 0 / 70%);
}

.reset-account-dialog-content {
  width: 100%;
  max-width: 420px;
  padding: 20px;
  border-top-left-radius: 20px;
  border-top-right-radius: 20px;
  background: url('@/assets/images/account/reset-account-dialog-background-1.png') no-repeat center
    top;
  background-size: cover;
  box-sizing: border-box;
  color: white;
  font-family: Poppins, sans-serif;

  .header {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 20px;

    .title {
      margin: 0;
      font-size: 18px;
      font-weight: 600;
    }

    .close-btn {
      position: absolute;
      top: 50%;
      right: 0;
      cursor: pointer;
      transform: translateY(-50%);
    }
  }

  .main-offer {
    position: relative;
    padding: 20px;
    padding-top: 50px;
    border-radius: 12px;
    background: url('@/assets/images/account/reset-account-dialog-image-1.png') no-repeat center
      center;
    background-size: cover;
    text-align: center;
    margin-bottom: 20px;

    .offer-banner {
      position: absolute;
      top: 0;
      left: 50%;
      width: 90%;
      max-width: 260px;
      margin: -10px auto 15px;
      padding: 8px;
      border-radius: 8px;
      background-color: rgb(255 255 255 / 90%);
      color: #3b82f6;
      font-size: 12px;
      font-weight: 500;
      transform: translateX(-50%);

      p {
        margin: 0;
        line-height: 1.4;
      }
    }

    .price-section {
      display: flex;
      justify-content: center;
      align-items: baseline;
      margin-bottom: 20px;

      .just-text {
        margin-right: 8px;
        font-size: 20px;
      }

      .price {
        font-size: 48px;
        font-weight: bold;
        line-height: 1;
      }

      .old-price {
        margin-left: 8px;
        color: rgb(255 255 255 / 70%);
        font-size: 20px;
        text-decoration: line-through;
      }
    }

    .get-it-button-wrapper {
      display: flex;
      justify-content: center;
    }

    .get-it-btn {
      width: 250px;
      height: 44px;
      border: none;
      border-radius: 22px;
      background: linear-gradient(90deg, #6a30e0 0%, #3b82f6 100%);
      color: white;
      font-size: 18px;
      font-weight: 600;
      cursor: pointer;
    }
  }

  .more-value {
    margin-bottom: 15px;
    font-size: 16px;
    font-weight: 600;
    text-align: left;
  }

  .product-list {
    display: flex;
    flex-direction: column;
    gap: 10px;

    .product-card {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px;
      border-radius: 8px;
      background-color: #2c313c;

      .product-info {
        display: flex;
        align-items: center;
        gap: 15px;

        .product-price {
          font-size: 28px;
          font-weight: bold;
        }

        .product-details {
          color: rgb(255 255 255 / 70%);
          font-size: 12px;

          .balance,
          .profit {
            color: white;
            font-size: 14px;
            font-weight: 600;
          }

          .balance {
            margin-right: 10px;
          }

          .balance-text {
            margin-right: 10px;
          }
        }
      }

      .product-action {
        text-align: right;

        .product-type {
          display: inline-block;
          margin-bottom: 8px;
          padding: 2px 8px;
          border-radius: 10px;
          background-color: #6a30e0;
          font-size: 10px;
        }

        .get-it-btn-small {
          padding: 8px 20px;
          border: none;
          border-radius: 8px;
          background-color: #3b82f6;
          color: white;
          font-size: 14px;
          cursor: pointer;
        }
      }
    }
  }
}
</style>
