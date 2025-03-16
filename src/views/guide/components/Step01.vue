<template>
  <div class="step-container">
    <div class="title">{{ t('GUIDE.STEP01_TITLE') }}</div>
    <div>
      <StepIndicator v-model="currentStep" />
      <BtnGroup />
    </div>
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
import BtnGroup from './BtnGroup.vue'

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
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100vh;
  background: url('@/assets/images/guide/step1.png') no-repeat;
  background-size: cover;
  background-position: center;

  .title {
    color: $text-white-0;
    font-size: 34px;
    font-weight: bold;
    text-align: center;
    padding-top: 40px;

    @media screen and (height <= 700px) {
      padding-top: 10px;
    }
  }
}
</style>
