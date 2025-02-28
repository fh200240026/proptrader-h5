<template>
  <div class="content">
    <div class="icon-wrapper">
      <img src="@/assets/images/payout-result_completed@2x.png" class="status-icon" />
    </div>
    <div class="status-text">{{ t('PAYOUT_RESULT.COMPLETED.STATUS') }}</div>
    <!-- <div class="description">
      <p
        v-html="formatHighlightText(t('PAYOUT_RESULT.COMPLETED.DESCRIPTION', { count: countDown }))"
      ></p>
    </div> -->
    <van-button class="proceed-btn" type="primary" block @click="handleProceed">
      {{ t('PAYOUT_RESULT.COMPLETED.PROCEED_BTN') }}
    </van-button>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { ROUTES } from '@/constants/routes'
import { IFRAME_ACTION_TYPE } from '@/constants/enums'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const countDown = ref(5)
const timer = ref(null)

const handleProceed = () => {
  window.parent.postMessage(
    {
      type: IFRAME_ACTION_TYPE.NAVIGATE_TO_ROUTE,
      route: ROUTES.ACCOUNT
    },
    '*'
  )
}

// const formatHighlightText = text => {
//   // 先处理插值
//   const interpolatedText = text.replace(/\{\{count\}\}/g, countDown.value)
//   // 再处理高亮标签
//   return interpolatedText.replace(
//     /\[\[highlight\]\](.*?)\[\[\/highlight\]\]/g,
//     '<span class="highlight">$1</span>'
//   )
// }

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
      width: 80px;
      height: 71px;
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
  }

  .description {
    width: 272px;
    text-align: center;
    margin-bottom: 60px;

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
        color: #00d45d;
        font-family: $font-family-sf-bold;
        font-size: 14px;
        font-weight: 700;
      }
    }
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
