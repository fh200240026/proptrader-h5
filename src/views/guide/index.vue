<template>
  <div class="guide-view" :class="{ 'step-1': step == 0, 'step-2': step > 0 }">
    <div class="guide-container">
      <van-swipe
        class="guide-swiper"
        :loop="false"
        @change="handleChange"
        :show-indicators="false"
        ref="swipeRef"
      >
        <van-swipe-item>
          <Step01 />
        </van-swipe-item>
        <van-swipe-item>
          <Step02 />
        </van-swipe-item>
      </van-swipe>
      <div>
        <StepIndicator v-model="step" />
        <BtnGroup />
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'
import { saveProBurialPointLogApi } from '@/server/api/save-pro-burial-point-log'
import { useGuideStore } from '@/stores/guide'
import StepIndicator from './components/StepIndicator.vue'
import BtnGroup from './components/BtnGroup.vue'
import Step01 from './components/Step01.vue'
import Step02 from './components/Step02.vue'

const guideStore = useGuideStore()
const { step } = storeToRefs(guideStore)
const swipeRef = ref(null)

const handleNext = () => {
  swipeRef.value?.next()
}

const isVisitStep2 = ref(false)
const handleChange = index => {
  step.value = index
  if (step.value === 1 && !isVisitStep2.value) {
    isVisitStep2.value = true
    // 引导页第二步按钮点击埋点
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.PV_GUIDE_PAGE_2,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.PV_GUIDE_PAGE_2]
      })
    )
  }
}

onMounted(() => {
  // 引导页第一步按钮点击埋点
  Promise.resolve(
    saveProBurialPointLogApi({
      pointType: BURIAL_POINT_TYPE.PV_GUIDE_PAGE_1,
      type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.PV_GUIDE_PAGE_1]
    })
  )
})
</script>

<style lang="scss" scoped>
.guide-view {
  position: relative;
  height: 100%;
  background-color: $bg-dark-1-1;
  inset: 0;
  scroll-behavior: auto;
  padding-top: calc(env(safe-area-inset-top));
  padding-top: calc(constant(safe-area-inset-top));
  padding-bottom: calc(env(safe-area-inset-bottom));
  padding-bottom: calc(constant(safe-area-inset-bottom));

  .guide-swiper {
    // position: absolute;
    z-index: 1;
    flex: 1;
    overflow: hidden auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  .guide-container {
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  // &.step-1 {
  //   .guide-container {
  //     background: url('@/assets/images/guide/guide-page-1@2x.png') no-repeat;
  //     background-size: cover;
  //     background-position: center;
  //   }
  // }

  // &.step-2 {
  //   .guide-container {
  //     background: url('@/assets/images/guide/guide-page-2@2x.png') no-repeat;
  //     background-size: cover;
  //     background-position: center;
  //   }
  // }
}
</style>
