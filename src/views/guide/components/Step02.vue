<template>
  <div class="step-container">
    <StepIndicator v-model="currentStep" />
    <BtnGroup />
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
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  background: url('@/assets/images/guide/step2.png') no-repeat;
  background-size: cover;
  background-position: center;
}
</style>
