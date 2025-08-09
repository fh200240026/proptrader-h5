<template>
  <el-dialog
    v-model="visible"
    :append-to-body="true"
    :show-close="false"
    :close-on-click-modal="true"
    align-center
    width="auto"
    class="pc-home-popups-dialog"
    @closed="handleClosed"
  >
    <component :is="currentPopupComponent" @close="handleClose" />
  </el-dialog>
</template>

<script setup>
import { computed, defineAsyncComponent, onMounted, ref } from 'vue'
import { useHomeNewStore } from '@/stores/home-new'
import { POPUP_NAMES } from '@/constants/enums'

const homeNewStore = useHomeNewStore()
const popupsToShow = computed(() => homeNewStore.homeData?.popUps || [])

const popupComponentMap = {
  [POPUP_NAMES.FIRST_1000]: defineAsyncComponent(() => import('./PCFirst1000Popup.vue'))
}

const currentPopupComponent = computed(() => {
  if (popupsToShow.value.length > 0) {
    const popupName = popupsToShow.value[0]
    return popupComponentMap[popupName] || null
  }
  //   return defineAsyncComponent(() => import('./PCFirst1000Popup.vue'))
  return null
})

// 首次进入（会话内未弹过）且有弹窗数据才显示
const visible = computed(() => !homeNewStore.hasShownPcPopup && popupsToShow.value.length > 0)

onMounted(() => {
  if (visible.value) homeNewStore.markHomePopupShown('pc')
})

const handleClose = () => {
  // 不再直接设置 visible.value = false，因为现在是计算属性
  homeNewStore.markHomePopupShown('pc')
}

const handleClosed = () => {
  homeNewStore.markHomePopupShown('pc')
}
</script>

<style lang="scss">
.pc-home-popups-dialog {
  font-family: Poppins;
  border: none !important;
  backdrop-filter: unset !important;

  * {
    font-family: Poppins;
  }

  &::before {
    display: none;
  }
}
</style>
