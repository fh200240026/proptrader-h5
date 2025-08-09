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
import { ref, computed, defineAsyncComponent, onMounted } from 'vue'
import { useHomeNewStore } from '@/stores/home-new'
import { POPUP_NAMES } from '@/constants/enums'

const homeNewStore = useHomeNewStore()
// 首次进入（会话内未弹过）才显示
const showPopup = ref(!homeNewStore.hasShownMobilePopup)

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
  // 默认展示 first1000 弹窗
  return defineAsyncComponent(() => import('./First1000Popup.vue'))
})

onMounted(() => {
  if (showPopup.value) homeNewStore.markHomePopupShown('mobile')
})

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
