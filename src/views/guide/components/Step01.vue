<template>
  <div class="step-container">
    <div class="title">{{ t('GUIDE.STEP01_TITLE') }}</div>
    <div class="img-con"></div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { useGuideStore } from '@/stores/guide'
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
  emit('next')
}
</script>

<style lang="scss" scoped>
.step-container {
  display: flex;
  flex-direction: column;
  height: 100%;

  .title {
    color: $text-white-0;
    font-size: 34px;
    font-weight: bold;
    text-align: center;
    padding-top: 40px;

    @media screen and (height <= 800px) {
      padding-top: 10px;
    }
  }

  .img-con {
    flex: 1;
    background-image: url('@/assets/images/guide/step1-img.png');
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
  }
}
</style>
