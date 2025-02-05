<template>
  <div class="guide-view" :class="{ 'step-2': step > 0 }">
    <van-swipe
      class="guide-swiper"
      :loop="false"
      @change="handleChange"
      :show-indicators="false"
      ref="swipeRef"
    >
      <van-swipe-item>
        <Step01 @next="handleNext" />
      </van-swipe-item>
      <van-swipe-item>
        <Step02 @next="handleNext" />
      </van-swipe-item>
      <van-swipe-item>
        <Step03 @next="handleNext" />
      </van-swipe-item>
      <van-swipe-item>
        <Step04 @next="handleNext" />
      </van-swipe-item>
      <van-swipe-item>
        <Step05 />
      </van-swipe-item>
    </van-swipe>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useGuideStore } from '@/stores/guide'
import Step01 from './components/Step01.vue'
import Step02 from './components/Step02.vue'
import Step03 from './components/Step03.vue'
import Step04 from './components/Step04.vue'
import Step05 from './components/Step05.vue'

const guideStore = useGuideStore()
const { step } = storeToRefs(guideStore)
const swipeRef = ref(null)

const handleNext = () => {
  swipeRef.value?.next()
}

const handleChange = index => {
  step.value = index
}
</script>

<style lang="scss" scoped>
.guide-view {
  position: relative;
  height: 100%;
  background-color: $bg-dark-1-1;

  .guide-swiper {
    position: absolute;
    z-index: 1;
    height: 100%;
    inset: 0;
    scroll-behavior: auto;
    padding-top: calc(env(safe-area-inset-top));
    padding-top: calc(constant(safe-area-inset-top));
    padding-bottom: calc(env(safe-area-inset-bottom));
    padding-bottom: calc(constant(safe-area-inset-bottom));
    background: $bg-dark-1;
    overflow: hidden auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }
}
</style>
