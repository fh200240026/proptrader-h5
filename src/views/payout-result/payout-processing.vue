<template>
  <div class="content">
    <div class="icon-wrapper">
      <img src="@/assets/images/payout-result_processing@2x.png" class="status-icon" />
    </div>
    <div class="status-text">
      {{ t('PAYOUT_RESULT.PROCESSING.STATUS')
      }}<span class="dots"><span>.</span><span>.</span><span>.</span></span>
    </div>
    <div class="description">
      <p v-html="formattedDescriptionText"></p>
    </div>
    <div class="tip-box">{{ t('PAYOUT_RESULT.PROCESSING.TIP') }}</div>
    <van-button class="proceed-btn" type="primary" block @click="handleProceed">
      {{ t('PAYOUT_RESULT.PROCESSING.PROCEED_BTN') }}
    </van-button>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { ROUTES } from '@/constants/routes'
import { IFRAME_ACTION_TYPE } from '@/constants/enums'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const countDown = ref(30)
const timer = ref(null)

const formattedDescriptionText = computed(() => {
  // 先处理插值
  const interpolatedText = t('PAYOUT_RESULT.PROCESSING.DESCRIPTION', { count: countDown.value })
  // 再处理高亮标签
  return interpolatedText.replace(
    /\[\[highlight\]\](.*?)\[\[\/highlight\]\]/g,
    '<span class="highlight">$1</span>'
  )
})

const handleProceed = () => {
  window.parent.postMessage(
    {
      type: IFRAME_ACTION_TYPE.NAVIGATE_TO_ROUTE,
      route: ROUTES.MY_BILLING
    },
    '*'
  )
}

const startCountDown = () => {
  timer.value = setInterval(() => {
    if (countDown.value > 0) {
      countDown.value--
    } else {
      clearInterval(timer.value)
      handleProceed()
    }
  }, 1000)
}

onMounted(() => {
  startCountDown()
})

onBeforeUnmount(() => {
  if (timer.value) {
    clearInterval(timer.value)
  }
})
</script>

<style lang="scss" scoped>
.content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  max-width: 335px;

  .icon-wrapper {
    margin-bottom: 30px;

    .status-icon {
      width: 95px;
      height: 64px;
    }
  }

  .status-text {
    color: #fff;
    font-family: $font-family-sf-bold;
    font-size: 18px;
    font-weight: 700;
    font-weight: bold;
    text-align: center;
    margin-bottom: 16px;
    line-height: normal;
    letter-spacing: 0;

    .dots {
      margin-left: 2px;
      display: inline-block;

      span {
        opacity: 0;
        animation: showDot 2s infinite;

        &:nth-child(1) {
          animation-delay: 0s;
        }

        &:nth-child(2) {
          animation-delay: 0.5s;
        }

        &:nth-child(3) {
          animation-delay: 1s;
        }
      }
    }
  }

  @keyframes showDot {
    0%,
    20% {
      opacity: 0;
    }

    40%,
    80% {
      opacity: 1;
    }

    100% {
      opacity: 0;
    }
  }

  .description {
    width: 272px;
    text-align: center;
    margin-bottom: 18px;

    p {
      margin: 0;
      color: #fff;
      font-family: $font-family-sf;
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
      text-align: center;
      letter-spacing: 0;

      :deep(.highlight) {
        color: #ff8535;
        font-family: $font-family-sf-bold;
        font-size: 14px;
        font-weight: 700;
      }
    }
  }

  .tip-box {
    min-width: 306px;
    min-height: 24px;
    padding: 8px 12px;
    margin-bottom: 60px;
    background: rgb(255 255 255 / 8%);
    border-radius: 50px;
    color: #fff;
    font-family: $font-family-sf;
    font-size: 10px;
    font-weight: 400;
    line-height: 16px;
    text-align: center;
  }

  .proceed-btn {
    width: 190px;
    height: 44px;
    background: transparent;
    color: $primary-color;
    font-family: $font-family-sf-medium;
    font-size: 16px;
    font-weight: 500;
    border: 1px solid $primary-color;
    border-radius: 22px;

    &:active {
      opacity: 0.9;
    }
  }
}
</style>
