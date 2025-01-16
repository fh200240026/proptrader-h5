<template>
  <van-nav-bar
    :title="title"
    :left-arrow="showBack"
    @click-left="router.back()"
    :border="false"
    class="nav-bar"
    fixed
  />
</template>

<script setup>
import { useRouter } from 'vue-router'

defineProps({
  title: {
    type: String,
    default: ''
  },
  showBack: {
    type: Boolean,
    default: true
  }
})

const router = useRouter()
</script>

<style lang="scss" scoped>
.nav-bar {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 100;
  width: 100%;
  background: transparent;

  :deep(.van-nav-bar__content) {
    background-color: $bg-dark-1;
  }

  :deep(.van-nav-bar__title) {
    color: $text-white-0;
    font-family: $font-family-bold;
    font-size: 18px;
  }

  :deep(.van-icon) {
    color: $text-white-0;
    font-size: 20px;
  }
}
</style>
