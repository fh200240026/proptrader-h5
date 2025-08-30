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
                Pay ${{ currentPrice }} Now !
              </van-button>
            </div>

            <div class="more-value">
              <p>More Great Value</p>
            </div>

            <RecommendProductList
              :recommend-list="recommendList"
              :recommend-loading="recommendLoading"
            />
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script setup>
import { ref, computed } from 'vue'
import RecommendProductList from './RecommendProductList.vue'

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
  },
  recommendList: {
    type: Array,
    default: () => []
  },
  recommendLoading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'confirm', 'cancel'])

// 计算当前价格（根据账户数据动态计算）
const currentPrice = computed(() => {
  return props.account?.resetPrice?.toFixed(2) || 'N/A'
})

const handleCancel = () => {
  emit('cancel')
}

const handleConfirm = () => {
  emit('confirm')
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
  top: 40%;
  left: 50%;
  z-index: 2002;
  width: 3.75rem;
  height: 7.3rem;
  background: url('@/assets/images/account/reset-account-dialog-background-light.png') no-repeat
    center top;
  background-size: 3.75rem 7.3rem;
  pointer-events: none;
  transform: translate(-50%, -50%);
}

.free-account-reset-dialog-content {
  position: relative;
  z-index: 2003;
  width: 3.75rem;
  height: 8.12rem;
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
    background: url('@/assets/images/account/reset-account-dialog-background-3.png') no-repeat
      center top;
    content: '';
    background-size: 3.75rem 8.12rem;
    pointer-events: none;
  }

  // 响应式缩放, useDynamicRem.js已设置等比缩放，暂时注释
  // @media (height <= 720px) {
  //   transform: scale(0.95);
  // }

  // @media (height <= 680px) {
  //   transform: scale(0.9);
  // }

  // @media (height <= 640px) {
  //   transform: scale(0.85);
  // }

  // @media (height <= 600px) {
  //   transform: scale(0.8);
  // }

  // @media (height <= 560px) {
  //   transform: scale(0.75);
  // }

  // @media (height <= 520px) {
  //   transform: scale(0.7);
  // }

  // @media (height <= 480px) {
  //   transform: scale(0.65);
  // }

  // @media (height <= 440px) {
  //   transform: scale(0.6);
  // }

  // @media (height <= 400px) {
  //   transform: scale(0.55);
  // }

  // @media (height <= 360px) {
  //   transform: scale(0.49);
  // }

  *:not(.van-icon, .van-icon *) {
    font-family: Poppins;
  }

  .header {
    position: absolute;
    top: 0.95rem;
    left: 0;
    z-index: 1;
    width: 100%;
    height: 1rem;

    .title {
      position: absolute;
      top: 0;
      left: 0.4rem;
      margin: 0;
      background: linear-gradient(90deg, #83acff 0%, #dfd0ff 62.86%);
      color: white;
      font-family: Roboto;
      font-size: 0.2rem;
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
      right: 0.3rem;
      cursor: pointer;
      padding: 0.04rem;
      transition: opacity 0.3s ease;

      svg {
        width: 0.16rem;
        height: 0.16rem;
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
    top: 1.2rem;
    left: 0;
    z-index: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 2.8rem;
    padding: 0.2rem;
    text-align: center;

    .offer-content {
      display: flex;
      flex-direction: column;
      gap: 0.1rem;
      width: 100%;
    }

    .divider {
      width: 2.95rem;
      height: 0.01rem;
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
        gap: 0.05rem;

        .period,
        .unlimited,
        .price,
        .discount,
        .step {
          color: white;
          font-size: 0.3rem;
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
            height: 0.02rem;
            background-color: rgb(255 255 255 / 70%);
            content: '';
            transform: translateY(-50%);
          }
        }

        .arrow {
          color: white;
          font-size: 0.16rem;
          font-weight: 400;
          text-align: center;
          font-style: normal;
          line-height: 1;
          text-transform: capitalize;
        }

        .split-text {
          color: white;
          font-size: 0.18rem;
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
        font-size: 0.12rem;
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
    top: 3.8rem;
    left: 0;
    z-index: 1;
    display: flex;
    justify-content: center;
    width: 100%;

    .pay-btn {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 2.8rem;
      height: 0.4rem;
      padding: 0 0.2rem;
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
      font-size: 0.16rem;
      font-weight: 700;
      cursor: pointer;
      border-radius: 0.43rem;
      border: 0.005rem solid #6598ff;
      box-shadow:
        0 0 0.074rem 0 #fff inset,
        0 0.07rem 0.061rem 0 rgb(10 26 58 / 51%);
      gap: 0.1rem;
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
    top: 4.3rem;
    left: 0.4rem;
    z-index: 1;
    width: 100%;
    color: $primary-light-blue;
    font-size: 0.12rem;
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
    inset: 4.5rem 0.38rem 0.4rem;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: 0.06rem;
    overflow: hidden auto;
  }
}
</style>
