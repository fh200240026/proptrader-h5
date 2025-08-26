<template>
  <teleport to="body">
    <transition name="fade">
      <div v-if="modelValue" class="reset-account-dialog-container">
        <div class="reset-account-dialog-overlay" @click.self="handleCancel">
          <div class="light-background"></div>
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
                <span class="just-text">Just $</span>
                <span class="price">21.6</span>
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

.reset-account-dialog-container {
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

.reset-account-dialog-overlay {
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
  top: 0;
  left: 0;
  z-index: 2002;
  width: 375px;
  height: 730px;
  background: url('@/assets/images/account/reset-account-dialog-background-light.png') no-repeat
    center top;
  background-size: 375px 730px;
  pointer-events: none;
}

.reset-account-dialog-content {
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
    background: url('@/assets/images/account/reset-account-dialog-background-1.png') no-repeat
      center top;
    content: '';
    background-size: 375px 812px;
    pointer-events: none;
  }

  // 响应式缩放，确保完全适合视口高度，无需滚动
  @media (height <= 720px) {
    transform: scale(0.95); // 720 * 0.95 = 684px
  }

  @media (height <= 680px) {
    transform: scale(0.9); // 680 * 0.90 = 612px
  }

  @media (height <= 640px) {
    transform: scale(0.85); // 640 * 0.85 = 544px
  }

  @media (height <= 600px) {
    transform: scale(0.8); // 600 * 0.80 = 480px
  }

  @media (height <= 560px) {
    transform: scale(0.75); // 560 * 0.75 = 420px
  }

  @media (height <= 520px) {
    transform: scale(0.7); // 520 * 0.70 = 364px
  }

  @media (height <= 480px) {
    transform: scale(0.65); // 480 * 0.65 = 312px
  }

  @media (height <= 440px) {
    transform: scale(0.6); // 440 * 0.60 = 264px
  }

  @media (height <= 400px) {
    transform: scale(0.55); // 400 * 0.55 = 220px
  }

  @media (height <= 360px) {
    transform: scale(0.49); // 360 * 0.49 = 176px
  }

  *:not(.van-icon, .van-icon *) {
    font-family: Poppins;
  }

  .header {
    position: absolute;
    top: 145px;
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

      &:hover,
      &:focus {
        opacity: 0.8;
        transform: scale(0.95);
      }
    }
  }

  .main-offer {
    position: absolute;
    top: 195px;
    left: 0;
    z-index: 1;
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
        margin: 0 5px 0 3px;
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
    z-index: 1;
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
      border-radius: 43px;
      border: 0.5px solid #6598ff;
      box-shadow:
        0 0 7.4px 0 #fff inset,
        0 7px 6.1px 0 rgb(10 26 58 / 51%);
      gap: 10px;
      align-self: stretch;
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
    top: 380px;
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
    inset: 400px 38px 40px;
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
            line-height: 11px; /* 91.667% */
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
