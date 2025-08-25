<template>
  <teleport to="body">
    <transition name="fade">
      <div v-if="modelValue" class="reset-account-dialog-overlay" @click.self="handleCancel">
        <div class="reset-account-dialog-content">
          <div class="header">
            <h2 class="title">Reset Account Now</h2>
            <div class="close-btn" @click="handleCancel">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 2L14 14M2 14L14 2"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
          </div>

          <div class="main-offer">
            <div class="offer-banner">
              <p>Pay Only 90% Of The Original Price To Reset Your Challenge And Continue</p>
            </div>
            <div class="price-section">
              <span class="just-text">Just </span>
              <span class="price">$21.6</span>
              <span class="old-price">$24</span>
            </div>
          </div>

          <div class="get-it-button-wrapper">
            <van-button
              class="get-it-btn"
              :loading="loading"
              :disabled="loading"
              @click="handleConfirm"
            >
              Get It
            </van-button>
          </div>

          <div class="more-value">
            <p>More Great Value</p>
          </div>

          <div class="product-list">
            <div v-for="(product, index) in otherProducts" :key="index" class="product-card">
              <div class="product-info">
                <div class="product-price">${{ product.price }}</div>
                <div class="product-details">
                  <div class="values">
                    <span class="balance">${{ product.balance }}</span>
                    <span class="profit">{{ product.profit }}</span>
                  </div>
                  <div class="labels">
                    <span class="balance-text">Balance</span>
                    <span class="profit-text">Profit</span>
                  </div>
                </div>
              </div>
              <div class="product-action">
                <div class="product-type">{{ product.type }}</div>
                <van-button class="get-it-btn-small" @click="handleGetOtherProduct">
                  Get It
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
import { ref } from 'vue'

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
  align-items: center;
  width: 100%;
  height: 100%;
  background-color: rgb(0 0 0 / 70%);
}

.reset-account-dialog-content {
  position: relative;
  width: 375px;
  height: 730px;
  padding: 0;
  background: url('@/assets/images/account/reset-account-dialog-background-1.png') no-repeat center
    top;
  color: white;
  font-family: Poppins;
  overflow-y: auto;
  border-top-left-radius: 20px;
  border-top-right-radius: 20px;
  background-size: 375px 730px;
  box-sizing: border-box;

  *:not(.van-icon, .van-icon *) {
    font-family: Poppins;
  }

  .header {
    position: absolute;
    top: 145px;
    right: 0;
    left: 0;
    width: 100%;
    height: 100px;

    .title {
      position: absolute;
      top: 0;
      left: 40px;
      margin: 0;
      background: linear-gradient(90deg, #83acff 0%, #dfd0ff 62.86%);
      color: white;
      font-family: Roboto;
      font-size: 20px;
      font-weight: 900;
      text-align: center;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      font-style: italic;
      line-height: normal;
      text-transform: capitalize;
    }

    .close-btn {
      position: absolute;
      top: 0;
      right: 30px;
      cursor: pointer;
      padding: 4px;
    }
  }

  .main-offer {
    position: absolute;
    top: 195px;
    left: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 220px;
    padding: 60px 20px 30px;
    text-align: center;
    border-radius: 16px;

    .offer-banner {
      position: absolute;
      top: -12px;
      left: 50%;
      width: calc(100% - 30px);
      padding: 10px 15px;
      color: $primary-color;
      font-size: 12px;
      font-weight: 400;
      text-align: center;
      max-width: 280px;
      border-radius: 12px;
      transform: translateX(-50%);
      font-style: normal;
      line-height: 120%; /* 14.4px */
      text-transform: capitalize;

      p {
        margin: 0;
      }
    }

    .price-section {
      position: absolute;
      top: 10px;
      display: flex;
      justify-content: center;
      align-items: baseline;
      margin: 30px 0 25px;
      gap: 4px;

      .just-text {
        color: #fff;
        font-size: 23px;
        font-weight: 300;
        text-align: center;
        font-style: normal;
        line-height: normal;
        text-transform: capitalize;
      }

      .price {
        margin: 0 8px;
        color: #fff;
        font-size: 50px;
        font-weight: 700;
        text-align: center;
        font-style: normal;
        line-height: normal;
        text-transform: capitalize;
      }

      .old-price {
        color: rgb(255 255 255 / 70%);
        font-size: 24px;
        text-decoration: line-through;
        font-weight: 500;
      }
    }
  }

  .get-it-button-wrapper {
    position: absolute;
    top: 330px;
    left: 0;
    display: flex;
    justify-content: center;
    width: 100%;

    .get-it-btn {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 280px;
      height: 40px;
      padding: 0 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      background: linear-gradient(
        91deg,
        #92b6ff 8.72%,
        #3200d7 39.47%,
        #3b76ec 57.76%,
        #c7daff 99.86%
      );
      color: white;
      font-size: 18px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.3s ease;
      border-radius: 43px;
      border: 0.5px solid #6598ff;
      box-shadow:
        0 0 7.4px 0 #fff inset,
        0 7px 6.1px 0 rgb(10 26 58 / 51%);
      gap: 10px;
      align-self: stretch;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgb(102 126 234 / 50%);
      }

      &:active {
        transform: translateY(0);
      }
    }
  }

  .more-value {
    position: absolute;
    top: 380px;
    left: 30px;
    width: 100%;
    color: $primary-light-blue;
    font-size: 12px;
    font-weight: 400;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;

    p {
      margin: 0;
    }
  }

  .product-list {
    position: absolute;
    inset: 400px 38px 40px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow-y: auto;

    .product-card {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 300px;
      height: 83px;
      padding: 16px;
      border-radius: 12px;
      background: url('@/assets/images/account/reset-account-dialog-image-1.png') no-repeat center
        center;
      background-size: cover;
      backdrop-filter: blur(10px);

      .product-info {
        display: flex;
        align-items: center;
        gap: 20px;

        .product-price {
          color: white;
          font-size: 42px;
          font-weight: 700;
          text-align: center;
          font-style: normal;
          line-height: normal;
          text-transform: capitalize;
        }

        .product-details {
          .values {
            margin-bottom: 4px;

            .balance,
            .profit {
              color: white;
              font-size: 14px;
              font-weight: 600;
              font-style: normal;
              line-height: normal;
              text-transform: capitalize;
            }

            .balance {
              margin-right: 15px;
            }
          }

          .labels {
            color: $primary-light-blue;
            font-size: 12px;
            font-weight: 400;
            text-align: center;
            font-style: normal;
            line-height: normal;
            text-transform: capitalize;

            .balance-text {
              margin-right: 15px;
            }
          }
        }
      }

      .product-action {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        text-align: right;

        .product-type {
          display: inline-block;
          align-self: center;
          width: 107.5px;
          height: 19.5px;
          background: linear-gradient(90deg, #21a2ff 0%, #8457ff 91.12%), rgb(255 255 255 / 10%);
          color: white;
          font-size: 12px;
          font-weight: 400;
          margin-bottom: 10px;
          border-radius: 12px;
          font-style: normal;
          text-transform: capitalize;
        }

        .get-it-btn-small {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 73px;
          height: 36px;
          background: $primary-color;
          color: white;
          font-size: 14px;
          font-weight: 600;
          text-align: center;
          border: none;
          border-radius: 55px;
          cursor: pointer;
          gap: 10px;
          font-style: normal;
          line-height: normal;
          text-transform: capitalize;

          &:hover,
          &:focus {
            opacity: 0.8;
          }
        }
      }
    }
  }
}
</style>
