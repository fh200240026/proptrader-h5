<template>
  <div class="sub-page-layout" :style="{ background: background }">
    <nav-bar :title="title" :show-back="showBack" :callback="callback" :bg-color="navBarBgColor" />
    <div class="sub-page-content" ref="contentRef">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
import NavBar from '@/pc/components/common/NavBar.vue'
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'

defineProps({
  title: {
    type: String,
    required: true
  },
  showBack: {
    type: Boolean,
    default: true
  },
  callback: {
    type: Function
  },
  navBarBgColor: {
    type: String,
    default: ''
  },
  background: {
    type: String,
    default: ''
  }
})

const route = useRoute()
const contentRef = ref(null)

// 监听路由变化，重置滚动位置
watch(
  () => route.fullPath,
  () => {
    if (contentRef.value) {
      contentRef.value.scrollTop = 0
    }
  }
)

// 组件挂载时也重置滚动位置
onMounted(() => {
  if (contentRef.value) {
    contentRef.value.scrollTop = 0
  }
})
</script>

<style lang="scss" scoped>
.sub-page-layout {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: $bg-dark-1;
  color: $text-white-0;
  overflow: hidden;

  .sub-page-content {
    height: calc(100% - var(--van-nav-bar-height));
    margin: var(--van-nav-bar-height) 0 0;
    padding-top: env(safe-area-inset-top);
    padding-top: constant(safe-area-inset-top);
    overflow: hidden auto;
    padding-bottom: env(safe-area-inset-bottom);
    padding-bottom: constant(safe-area-inset-bottom);
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: none;
  }
}
</style>
