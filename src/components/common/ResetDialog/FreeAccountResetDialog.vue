<template>
  <teleport to="body">
    <transition name="fade">
      <div v-if="modelValue" class="free-account-reset-dialog-container">
        <div class="free-account-reset-dialog-overlay" @click.self="handleCancel">
          <div class="light-background"></div>
          <div class="free-account-reset-dialog-content">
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
              <div class="offer-content">
                <div class="title-section">
                  <div class="title-row">
                    <span class="period">30D</span>
                    <span class="arrow">- ></span>
                    <span class="unlimited">Unlimited</span>
                  </div>
                  <div class="sub-title-row">Trading Period</div>
                </div>

                <div class="divider"></div>

                <div class="title-section">
                  <div class="title-row">
                    <span class="price">$20</span>
                    <span class="arrow">- ></span>
                    <span class="discount">80%</span>
                    <span class="split-text">Split</span>
                  </div>
                  <div class="sub-title-row">Profit Limit</div>
                </div>

                <div class="divider"></div>

                <div class="title-section">
                  <div class="title-row">
                    <span class="step step-disabled">Step 1</span>
                    <span class="arrow">- ></span>
                    <span class="step">Step 2</span>
                  </div>
                  <div class="sub-title-row">Start Form</div>
                </div>
              </div>
            </div>

            <div class="pay-button-wrapper">
              <van-button
                class="pay-btn"
                :loading="loading"
                :disabled="loading"
                @click="handleConfirm"
              >
                Pay $6.99 Now !
              </van-button>
            </div>

            <div class="more-value">
              <p>More Great Value</p>
            </div>

            <div class="product-list">
              <div v-for="(product, index) in otherProducts" :key="index" class="product-card">
                <div class="product-info">
                  <div class="product-price">
                    <span class="product-price-prefix">$</span>
                    <span class="product-price-value">{{ product.price }}</span>
                  </div>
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
                  <div class="product-type">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="108"
                      height="20"
                      viewBox="0 0 108 20"
                      fill="none"
                    >
                      <path
                        d="M107.5 8C107.5 3.58172 103.918 0 99.5 0H0L9.75903 16.5479C10.8379 18.3773 12.8034 19.5 14.9272 19.5H99.5C103.918 19.5 107.5 15.9183 107.5 11.5V8Z"
                        fill="white"
                        fill-opacity="0.1"
                      />
                      <path
                        d="M107.5 8C107.5 3.58172 103.918 0 99.5 0H0L9.75903 16.5479C10.8379 18.3773 12.8034 19.5 14.9272 19.5H99.5C103.918 19.5 107.5 15.9183 107.5 11.5V8Z"
                        fill="url(#paint0_linear_2779_28571)"
                      />
                      <defs>
                        <linearGradient
                          id="paint0_linear_2779_28571"
                          x1="107.5"
                          y1="9.75"
                          x2="9.54634"
                          y2="9.75"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop stop-color="#21A2FF" />
                          <stop offset="1" stop-color="#8457FF" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <span class="product-type-text">{{ product.type }}</span>
                  </div>
                  <van-button class="get-it-btn-small" @click="handleGetOtherProduct">
                    Get It
                  </van-button>
                </div>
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

.free-account-reset-dialog-container {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 2000;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: transparent;
  margin-top: calc(env(safe-area-inset-top));
  margin-top: calc(constant(safe-area-inset-top));
  touch-action: none;
  overscroll-behavior: none;
}

.free-account-reset-dialog-overlay {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2001;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  background-color: rgb(0 0 0 / 70%);
  overflow: hidden;
}

.light-background {
  position: absolute;
  top: -30px;
  left: 0;
  z-index: 2002;
  width: 375px;
  height: 730px;
  background: url('@/assets/images/account/reset-account-dialog-background-light.png') no-repeat
    center top;
  background-size: 375px 730px;
  pointer-events: none;
}

.free-account-reset-dialog-content {
  position: relative;
  z-index: 2003;
  width: 375px;
  height: 812px;
  color: white;
  font-family: Poppins;
  box-sizing: border-box;
  overflow: hidden auto;
  transform-origin: center center;

  // 主背景图 - 显示在最上层
  &::before {
    position: absolute;
    top: 0;
    left: 0;
    z-index: -1;
    width: 100%;
    height: 100%;
    background: url('@/assets/images/account/reset-account-dialog-background-2.png') no-repeat
      center top;
    content: '';
    background-size: 375px 812px;
    pointer-events: none;
  }

  // 响应式缩放，确保完全适合视口高度，无需滚动
  @media (height <= 720px) {
    transform: scale(0.95);
  }

  @media (height <= 680px) {
    transform: scale(0.9);
  }

  @media (height <= 640px) {
    transform: scale(0.85);
  }

  @media (height <= 600px) {
    transform: scale(0.8);
  }

  @media (height <= 560px) {
    transform: scale(0.75);
  }

  @media (height <= 520px) {
    transform: scale(0.7);
  }

  @media (height <= 480px) {
    transform: scale(0.65);
  }

  @media (height <= 440px) {
    transform: scale(0.6);
  }

  @media (height <= 400px) {
    transform: scale(0.55);
  }

  @media (height <= 360px) {
    transform: scale(0.49);
  }

  *:not(.van-icon, .van-icon *) {
    font-family: Poppins;
  }

  .header {
    position: absolute;
    top: 95px;
    left: 0;
    z-index: 1;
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
      transition: opacity 0.3s ease;

      &:hover,
      &:focus {
        opacity: 0.8;
        transform: scale(0.95);
      }
    }
  }

  .main-offer {
    position: absolute;
    top: 120px;
    left: 0;
    z-index: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 280px;
    padding: 20px;
    text-align: center;

    .offer-content {
      display: flex;
      flex-direction: column;
      gap: 10px;
      width: 100%;
    }

    .divider {
      width: 295px;
      height: 1px;
      margin: 0 auto;
      background: linear-gradient(
        90deg,
        transparent 0%,
        rgb(255 255 255 / 30%) 50%,
        transparent 100%
      );
      opacity: 0.6;
    }

    .title-section {
      text-align: center;

      .title-row {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 5px;

        .period,
        .unlimited,
        .price,
        .discount,
        .step {
          color: white;
          font-size: 30px;
          font-weight: 700;
          text-align: center;
          font-style: normal;
          line-height: 1;
          text-transform: capitalize;
        }

        .step-disabled {
          position: relative;

          //   opacity: 0.6;

          &::after {
            position: absolute;
            top: 50%;
            left: 0;
            width: 100%;
            height: 2px;
            background-color: rgb(255 255 255 / 70%);
            content: '';
            transform: translateY(-50%);
          }
        }

        .arrow {
          color: white;
          font-size: 16px;
          font-weight: 400;
          text-align: center;
          font-style: normal;
          line-height: 1;
          text-transform: capitalize;
        }

        .split-text {
          color: white;
          font-size: 18px;
          font-weight: 400;
          opacity: 0.9;
          text-align: center;
          font-style: normal;
          line-height: 1;
          text-transform: capitalize;
        }
      }

      .sub-title-row {
        color: white;
        font-size: 12px;
        font-weight: 400;
        text-align: center;
        opacity: 0.8;
        font-style: normal;
        line-height: 1.5;
        text-transform: capitalize;
      }
    }
  }

  .pay-button-wrapper {
    position: absolute;
    top: 380px;
    left: 0;
    z-index: 1;
    display: flex;
    justify-content: center;
    width: 100%;

    .pay-btn {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 280px;
      height: 40px;
      padding: 0 20px;
      background: linear-gradient(
        91deg,
        #92b6ff 8.72%,
        #3200d7 39.47%,
        #3b76ec 57.76%,
        #c7daff 99.86%
      );
      color: white;
      color: #fff;
      font-family: Poppins;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
      border-radius: 43px;
      border: 0.5px solid #6598ff;
      box-shadow:
        0 0 7.4px 0 #fff inset,
        0 7px 6.1px 0 rgb(10 26 58 / 51%);
      gap: 10px;
      align-self: stretch;
      font-style: normal;
      line-height: normal;
      text-transform: capitalize;
      transition: opacity 0.3s ease;

      &:hover,
      &:focus {
        opacity: 0.8;
        transform: scale(0.95);
      }
    }
  }

  .more-value {
    position: absolute;
    top: 430px;
    left: 40px;
    z-index: 1;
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
    inset: 450px 38px 40px;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: 6px;
    overflow: hidden auto;

    .product-card {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 300px;
      height: 83px;
      border-radius: 12px;
      background: url('@/assets/images/account/reset-account-dialog-image-1.png') no-repeat center
        center;
      background-size: cover;
      backdrop-filter: blur(10px);

      .product-info {
        display: flex;
        align-items: center;
        padding: 15px;
        gap: 30px;

        .product-price {
          display: flex;
          align-items: baseline;
          gap: 4px;

          .product-price-prefix {
            font-size: 18px;
            font-weight: 500;
            text-align: center;
            font-style: normal;
            line-height: normal;
            text-transform: capitalize;
          }

          .product-price-value {
            color: white;
            font-size: 42px;
            font-weight: 700;
            text-align: center;
            font-style: normal;
            line-height: normal;
            text-transform: capitalize;
          }
        }

        .product-details {
          .values {
            line-height: 1.2;

            .balance,
            .profit {
              color: white;
              font-size: 14px;
              font-weight: 600;
              font-style: normal;
              text-transform: capitalize;
            }

            .balance {
              margin-right: 10px;
            }
          }

          .labels {
            color: $primary-light-blue;
            font-size: 12px;
            font-weight: 400;
            text-align: center;
            font-style: normal;
            line-height: 1.2;
            text-transform: capitalize;

            .balance-text {
              margin-right: 10px;
            }
          }
        }
      }

      .product-action {
        position: absolute;
        top: 0;
        right: 0;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        text-align: right;

        .product-type {
          position: relative;
          display: inline-block;
          align-self: center;
          width: 108px;
          height: 20px;
          margin-bottom: 10px;

          svg {
            width: 100%;
            height: 100%;
          }

          .product-type-text {
            position: absolute;
            top: 50%;
            left: 50%;
            margin: -1px 0 0 3px;
            color: white;
            font-size: 12px;
            font-weight: 400;
            transform: translate(-50%, -50%);
            white-space: nowrap;
            font-style: normal;
            line-height: 11px;
            text-transform: capitalize;
          }
        }

        .get-it-btn-small {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 73px;
          height: 36px;
          margin: -5px 13px 0 0;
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
          transition: opacity 0.3s ease;

          &:hover,
          &:focus {
            opacity: 0.8;
            transform: scale(0.95);
          }
        }
      }
    }
  }
}
</style>
