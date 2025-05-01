<template>
  <div class="guide-view" :class="{ 'step-1': step == 0, 'step-2': step > 0 }">
    <van-swipe
      :loop="false"
      class="guide-swiper"
      @change="handleChange"
      :show-indicators="false"
      ref="swipeRef"
    >
      <!-- <van-swipe-item>
        <img src="@/assets/images/guide/guide-page-1@2x.jpg" class="guide-image" alt="" />
      </van-swipe-item> -->
      <van-swipe-item>
        <img src="@/assets/images/guide/guide-page-2@2x.jpg" class="guide-image" alt="" />
      </van-swipe-item>
    </van-swipe>
    <div class="footer-container">
      <!-- <StepIndicator v-model="step" /> -->
      <BtnGroup />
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
  position: fixed;
  height: 100%;
  background-color: $bg-dark-1-1;
  inset: 0;
  scroll-behavior: auto;
  padding-top: calc(env(safe-area-inset-top));
  padding-top: calc(constant(safe-area-inset-top));

  .guide-swiper {
    height: 100%;
  }

  .footer-container {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 100%;
    padding-bottom: calc(env(safe-area-inset-bottom));
    padding-bottom: calc(constant(safe-area-inset-bottom));
  }

  .guide-image {
    position: absolute;
    left: 50%;
    width: auto;
    height: 100%;
    transform: translateX(-50%);
    min-width: 100%;
    object-position: center center;
  }
}
</style>
