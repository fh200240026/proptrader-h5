<template>
  <div class="back-button" :class="{ invisible: !visible }" @click="handleBack">
    <van-icon name="arrow-left" size="28" />
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  visible: {
    type: Boolean,
    default: true
  },
  goback: {
    type: String,
    default: ''
  }
})

const router = useRouter()

const handleBack = () => {
  if (!props.visible) return

  if (props.goback) {
    router.push({ name: props.goback })
  } else {
    router.back()
  }
}
</script>

<style lang="scss" scoped>
.back-button {
  position: fixed;
  top: 8px;
  right: 0;
  left: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  height: 36px;
  padding-left: 20px;
  gap: 5px;
  cursor: pointer;

  &.invisible {
    visibility: hidden;
    pointer-events: none;
  }

  .back-icon {
    width: 19px;
    height: 10px;
  }

  span {
    color: $primary-color;
    font-size: 14px;
    line-height: 16px;
  }
}
</style>
