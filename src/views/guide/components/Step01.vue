<template>
  <div class="step-container">
    <div class="img-container">
      <img class="step-bg" src="@/assets/images/guide_step1.jpg" alt="" />
      <img class="logo" src="@/assets/images/logo/logo_white.png" alt="" />
    </div>
    <div class="title">{{ t('GUIDE.STEP01.TITLE') }}</div>
    <div class="desc" v-html="formattedDesc"></div>
    <StepIndicator v-model="currentStep" />
    <van-button class="action-btn" type="primary" @click="handleNext">
      {{ t('GUIDE.STEP01.NEXT_BTN') }}
    </van-button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { useGuideStore } from '@/stores/guide'
import { saveProBurialPointLogApi } from '@/server/api/save-pro-burial-point-log'
import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'
import StepIndicator from './StepIndicator.vue'

const { t } = useI18n()
const emit = defineEmits(['next'])
const { step: currentStep } = storeToRefs(useGuideStore())

const formattedDesc = computed(() => {
  const rawText = t('GUIDE.STEP01.DESC')
  return rawText.replace(
    /\[\[highlight\]\](.*?)\[\[\/highlight\]\]/g,
    '<span class="highlight">$1</span>'
  )
})

const handleNext = async () => {
  // 引导页第一步按钮点击埋点
  Promise.resolve(
    saveProBurialPointLogApi({
      pointType: BURIAL_POINT_TYPE.GUIDE_STEP1_NEXT,
      type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.GUIDE_STEP1_NEXT]
    })
  )
  emit('next')
}
</script>

<style lang="scss" scoped>
.step-container {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #fff;

  .img-container {
    position: relative;
    z-index: -1;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    min-height: 424px;

    .step-bg {
      position: absolute;
      top: 0;
      left: 0;
      z-index: -10;
      width: 100%;
      object-fit: cover;
    }

    .logo {
      margin-top: 80px;
      width: 210px;
      object-fit: cover;
    }
  }

  .title {
    font-family: $font-family-sf-black;
    font-size: 28px;
    font-weight: 900;
    line-height: 24px;
    letter-spacing: 0;
    margin-top: -40px;
    margin-bottom: 20px;
    text-align: center;
  }

  .desc {
    height: 138px;
    padding: 0 28px;
    font-family: $font-family-sf;
    font-size: 18px;
    font-weight: 400;
    text-align: center;
    line-height: 28px;
    opacity: 0.8;
    margin-bottom: 35px;

    :deep(.highlight) {
      color: $text-yellow-2;
      font-family: $font-family-sf-bold;
      font-weight: 700;
    }
  }

  .action-btn {
    display: flex;
    justify-content: center;
    align-items: center;
    width: calc(100% - 56px);
    height: 50px;
    font-size: 18px;
    font-weight: 500;
    background-color: $primary-color;
    border-radius: 25px;
    cursor: pointer;
    margin-bottom: 50px;
  }
}
</style>
