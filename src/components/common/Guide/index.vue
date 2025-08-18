<template>
  <Teleport v-if="isShow" to="body">
    <div class="guide-con">
      <Step0Item v-if="currentStep === 0" @skip="handleSkip" @next="handleNext" />
      <Step1Item v-if="currentStep === 1" @skip="handleSkip" @next="handleNext" />
      <Step2Item v-if="currentStep === 2" @skip="handleSkip" @next="handleNext" />
      <Step3Item v-if="currentStep === 3" @skip="handleSkip" @next="handleNext" />
      <Step4Item v-if="currentStep === 4" @skip="handleSkip" />
    </div>
  </Teleport>
</template>

<script setup>
import Step0Item from './components/Step0.vue'
import Step1Item from './components/Step1.vue'
import Step2Item from './components/Step2.vue'
import Step3Item from './components/Step3.vue'
import Step4Item from './components/Step4.vue'
// 判断是否第一次注册登录
const isShow = ref(localStorage.getItem('IS_SHOW_GUIDE') !== 'true')

// 当前步骤
const currentStep = ref(0)

// 跳过
const handleSkip = () => {
  localStorage.removeItem('IS_SHOW_GUIDE')
  isShow.value = false
}

// 下一步
const handleNext = () => {
  currentStep.value += 1
}
</script>

<style lang="scss" scoped>
.guide-con {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 9999;
  background-color: rgba(#000000, 0.8);
  padding-top: env(safe-area-inset-top);
  padding-top: constant(safe-area-inset-top);
}
</style>
