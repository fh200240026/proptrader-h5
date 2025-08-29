<template>
  <teleport to="body">
    <transition name="fade">
      <div v-if="modelValue" class="pc-reset-account-dialog-container">
        <div class="pc-reset-account-dialog-overlay" @click.self="handleCancel">
          <div class="light-background"></div>
          <div class="pc-reset-account-dialog-content">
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
              <el-button
                class="get-it-btn"
                :loading="loading"
                :disabled="loading"
                @click="handleConfirm"
              >
                Get It
              </el-button>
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
                  <el-button class="get-it-btn-small" @click="handleGetOtherProduct">
                    Get It
                  </el-button>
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

.pc-reset-account-dialog-container {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 2000;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: transparent;
  touch-action: none;
  overscroll-behavior: none;
}

.pc-reset-account-dialog-overlay {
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
  top: 50%;
  left: 50%;
  z-index: 2002;
  width: 6rem;
  height: 11.68rem;
  background: url('@/assets/images/account/reset-account-dialog-background-light.png') no-repeat
    center top;
  background-size: 6rem 11.68rem;
  pointer-events: none;
  transform: translate(-50%, -50%);
}

.pc-reset-account-dialog-content {
  position: relative;
  z-index: 2003;
  width: 6rem;
  height: 12.99rem;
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
    background-size: 6rem 12.99rem;
    pointer-events: none;
  }

  *:not(.el-icon, .el-icon *) {
    font-family: Poppins;
  }

  .header {
    position: absolute;
    top: 2.32rem;
    left: 0;
    z-index: 1;
    width: 100%;
    height: 1.6rem;

    .title {
      position: absolute;
      top: 0;
      left: 0.64rem;
      margin: 0;
      background: linear-gradient(90deg, #83acff 0%, #dfd0ff 62.86%);
      color: white;
      font-family: Roboto;
      font-size: 0.32rem;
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
      right: 0.48rem;
      cursor: pointer;
      padding: 0.06rem;

      svg {
        width: 0.26rem;
        height: 0.26rem;
      }

      &:hover,
      &:focus {
        opacity: 0.8;
        transform: scale(0.95);
      }
    }
  }

  .main-offer {
    position: absolute;
    top: 3.12rem;
    left: 0;
    z-index: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 3.52rem;
    padding: 0.96rem 0.32rem 0.48rem;
    text-align: center;
    border-radius: 0.26rem;

    .offer-banner {
      position: absolute;
      top: -0.19rem;
      left: 50%;
      width: calc(100% - 0.48rem);
      padding: 0.16rem 0.24rem;
      color: $primary-color;
      font-size: 0.19rem;
      font-weight: 400;
      text-align: center;
      max-width: 4.48rem;
      border-radius: 0.19rem;
      transform: translateX(-50%);
      font-style: normal;
      line-height: 120%;
      text-transform: capitalize;

      p {
        margin: 0;
      }
    }

    .price-section {
      position: absolute;
      top: 0.16rem;
      display: flex;
      justify-content: center;
      align-items: baseline;
      margin: 0.48rem 0 0.4rem;

      .just-text {
        color: #fff;
        font-size: 0.37rem;
        font-weight: 300;
        text-align: center;
        font-style: normal;
        line-height: normal;
        text-transform: capitalize;
      }

      .price {
        margin: 0 0.08rem 0 0.05rem;
        color: #fff;
        font-size: 0.8rem;
        font-weight: 700;
        text-align: center;
        font-style: normal;
        line-height: normal;
        text-transform: capitalize;
      }

      .old-price {
        color: rgb(255 255 255 / 70%);
        font-size: 0.38rem;
        text-decoration: line-through;
        font-weight: 500;
      }
    }
  }

  .get-it-button-wrapper {
    position: absolute;
    top: 5.28rem;
    left: 0;
    z-index: 1;
    display: flex;
    justify-content: center;
    width: 100%;

    .get-it-btn {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 4.48rem;
      height: 0.64rem;
      padding: 0 0.32rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      background: linear-gradient(
        91deg,
        #92b6ff 8.72%,
        #3200d7 39.47%,
        #3b76ec 57.76%,
        #c7daff 99.86%
      );
      color: white;
      font-size: 0.29rem;
      font-weight: 700;
      cursor: pointer;
      border-radius: 0.69rem;
      border: 0.008rem solid #6598ff;
      box-shadow:
        0 0 0.12rem 0 #fff inset,
        0 0.11rem 0.1rem 0 rgb(10 26 58 / 51%);
      gap: 0.16rem;
      align-self: stretch;
      transition: opacity 0.3s ease;

      &:hover,
      &:focus {
        opacity: 0.8;
        transform: scale(0.98);
      }
    }
  }

  .more-value {
    position: absolute;
    top: 6.08rem;
    left: 0.64rem;
    z-index: 1;
    width: 100%;
    color: $primary-light-blue;
    font-size: 0.19rem;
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
    inset: 6.4rem 0.61rem 0.64rem;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
    overflow: hidden auto;

    .product-card {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 4.8rem;
      height: 1.33rem;
      border-radius: 0.19rem;
      background: url('@/assets/images/account/reset-account-dialog-image-1.png') no-repeat center
        center;
      background-size: cover;
      backdrop-filter: blur(0.16rem);

      .product-info {
        display: flex;
        align-items: center;
        padding: 0.24rem;
        gap: 0.48rem;

        .product-price {
          display: flex;
          align-items: baseline;
          gap: 0.06rem;

          .product-price-prefix {
            font-size: 0.29rem;
            font-weight: 500;
            text-align: center;
            font-style: normal;
            line-height: normal;
            text-transform: capitalize;
          }

          .product-price-value {
            color: white;
            font-size: 0.67rem;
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
              font-size: 0.22rem;
              font-weight: 600;
              font-style: normal;
              text-transform: capitalize;
            }

            .balance {
              margin-right: 0.16rem;
            }
          }

          .labels {
            color: $primary-light-blue;
            font-size: 0.19rem;
            font-weight: 400;
            text-align: center;
            font-style: normal;
            line-height: 1.2;
            text-transform: capitalize;

            .balance-text {
              margin-right: 0.16rem;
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
          width: 1.73rem;
          height: 0.32rem;
          margin-bottom: 0.16rem;

          svg {
            width: 100%;
            height: 100%;
          }

          .product-type-text {
            position: absolute;
            top: 50%;
            left: 50%;
            margin: -0.02rem 0 0 0.05rem;
            color: white;
            font-size: 0.19rem;
            font-weight: 400;
            transform: translate(-50%, -50%);
            white-space: nowrap;
            font-style: normal;
            line-height: 0.18rem;
            text-transform: capitalize;
          }
        }

        .get-it-btn-small {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 1.17rem;
          height: 0.58rem;
          margin: -0.08rem 0.21rem 0 0;
          background: $primary-color;
          color: white;
          font-size: 0.22rem;
          font-weight: 600;
          text-align: center;
          border: none;
          border-radius: 0.88rem;
          cursor: pointer;
          gap: 0.16rem;
          font-style: normal;
          line-height: normal;
          text-transform: capitalize;
          transition: opacity 0.3s ease;

          &:hover,
          &:focus {
            opacity: 0.8;
            transform: scale(0.98);
          }
        }
      }
    }
  }
}
</style>
