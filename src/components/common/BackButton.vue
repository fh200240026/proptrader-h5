<template>
  <div class="back-button" :class="{ invisible: !visible }" @click="handleBack">
    <van-icon name="arrow-left" color="#F15B44" size="22" />
    <span>{{ TEXTS.BUTTONS.BACK }}</span>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { TEXTS } from '@constants/texts'

const props = defineProps({
  visible: {
    type: Boolean,
    default: true
  }
})

const router = useRouter()

const handleBack = () => {
  if (props.visible) {
    router.back()
  }
}
</script>

<style lang="scss" scoped>
.back-button {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px;
  cursor: pointer;
  height: 54px; // 增加高度以适应固定定位
  background: linear-gradient(180deg, rgb(0 0 0 / 80%) 0%, rgb(0 0 0 / 0%) 100%);

  &.invisible {
    visibility: hidden;
    pointer-events: none;
  }

  span {
    color: $primary-color;
    font-size: 16px;
  }
}
</style>
