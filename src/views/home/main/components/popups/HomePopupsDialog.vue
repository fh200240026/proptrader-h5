<template>
  <van-popup
    v-model:show="showPopup"
    :overlay="true"
    :lock-scroll="true"
    position="center"
    class="home-popups-dialog"
    :close-on-click-overlay="true"
    teleport="body"
    @close="handleClose"
  >
    <component :is="currentPopupComponent" @close="handleClose" />
  </van-popup>
</template>

<script setup>
import { ref, computed, defineAsyncComponent, watch } from 'vue'
import { useHomeNewStore } from '@/stores/home-new'
import { POPUP_NAMES } from '@/constants/enums'
import { storeToRefs } from 'pinia'

const homeNewStore = useHomeNewStore()
const { isShowGuide } = storeToRefs(homeNewStore)
const popupsToShow = computed(() => homeNewStore.homeData?.popUps || [])

const popupComponentMap = {
  [POPUP_NAMES.FIRST_1000]: defineAsyncComponent(() => import('./First1000Popup.vue'))
  // 在这里可以添加其他弹窗组件的映射
}

const currentPopupComponent = computed(() => {
  if (popupsToShow.value.length > 0) {
    const popupName = popupsToShow.value[0] // 简单处理，只显示第一个
    return popupComponentMap[popupName] || null
  }
  // return defineAsyncComponent(() => import('./First1000Popup.vue'))
  return null
})

// 用 ref 控制显示，避免在标记为已显示后立刻被计算属性关闭导致闪烁
const showPopup = ref(false)

// 监听数据与已显示标记，决定是否弹出
watch(
  [() => homeNewStore.hasShownMobilePopup, isShowGuide, popupsToShow],
  () => {
    const shouldShow =
      !homeNewStore.isShowGuide &&
      !homeNewStore.hasShownMobilePopup &&
      popupsToShow.value.length > 0
    if (shouldShow && !showPopup.value) {
      showPopup.value = true
    }
  },
  { immediate: true }
)

const handleClose = () => {
  showPopup.value = false
  homeNewStore.markHomePopupShown('mobile')
}
</script>

<style lang="scss" scoped>
.home-popups-dialog {
  background-color: transparent;
  overflow: visible;
  font-family: Poppins;

  *:not(.van-icon, .van-icon *) {
    font-family: Poppins;
  }
}
</style>
