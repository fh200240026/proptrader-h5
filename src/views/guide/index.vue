<template>
  <div class="guide-view" :class="{ 'step-2': step !== 0 }">
    <Step01 v-if="step === 0" @next="handleNext" />
    <Step02 v-if="step === 1" @next="handleNext" />
    <Step03 v-if="step === 2" />
    <div class="bottom-container"></div>
  </div>
</template>

<script setup>
import Step01 from './components/Step01.vue'
import Step02 from './components/Step02.vue'
import Step03 from './components/Step03.vue'
const step = ref(0)

const handleNext = () => {
  step.value++
}
</script>

<style lang="scss" scoped>
.guide-view {
  background-color: #0d2329;
  background-image: url('@/assets/images/guide-bac.png');
  background-position: top;
  background-size: cover;
  height: 100vh;
  overflow-y: auto;

  &.step-2 {
    background-image: url('@/assets/images/guide-bac2.png');
  }

  .bottom-container {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 143px;
    overflow: hidden;

    &::after {
      content: '';
      position: absolute;
      bottom: -140px;
      left: -101px;
      width: 577.77px;
      height: 283px;
      background-image: url('@/assets/images/page_footer_bac@2x.png');
      background-size: cover;
    }
  }
}
</style>
