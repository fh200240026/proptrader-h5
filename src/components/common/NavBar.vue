<template>
  <van-nav-bar
    :title="title"
    :left-arrow="showBack"
    @click-left="handleBack"
    :border="false"
    class="nav-bar"
    :class="{ 'has-bg': bgColor }"
    :style="{ '--nav-bg-color': bgColor }"
    fixed
  />
</template>

<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  showBack: {
    type: Boolean,
    default: true
  },
  callback: {
    type: Function
  },
  bgColor: {
    type: String,
    default: ''
  }
})

const router = useRouter()

const handleBack = () => {
  if (props.callback) {
    props.callback(() => {
      router.back()
    })
  } else {
    router.back()
  }
}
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

  &.has-bg {
    :deep(.van-nav-bar__content) {
      background-color: var(--nav-bg-color);
    }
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
