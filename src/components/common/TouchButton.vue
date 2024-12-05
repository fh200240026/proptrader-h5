<template>
  <van-button
    v-bind="buttonProps"
    :class="[{ 'btn-touch': isTouched && !buttonProps.disabled }, 'touch-button']"
    @touchstart="handleTouchStart"
    @touchend="handleTouchEnd"
    @touchcancel="handleTouchEnd"
    touchable="true"
  >
    <slot></slot>
  </van-button>
  <!-- <van-button v-bind="buttonProps" touchable="false">
    <slot></slot>
  </van-button> -->
</template>

<script setup>
import { ref, computed } from 'vue'
import debounce from 'lodash-es/debounce'

const props = defineProps({
  type: {
    type: String,
    default: 'primary'
  }
})

const attrs = useAttrs()
const buttonProps = computed(() => ({
  type: props.type,
  ...attrs
}))

const isTouched = ref(false)
const emit = defineEmits(['touchstart', 'touchend', 'touchcancel'])

// 优化触摸开始处理
const handleTouchStart = event => {
  if (buttonProps.value.disabled || isTouched.value) return
  isTouched.value = true
  emit('touchstart', event)
}

// 使用 debounce 优化触摸结束处理
const handleTouchEnd = debounce(event => {
  if (buttonProps.value.disabled || !isTouched.value) return
  isTouched.value = false
  emit(event.type === 'touchend' ? 'touchend' : 'touchcancel', event)
}, 50)
</script>

<style lang="scss" scoped>
.btn-touch {
  opacity: 0.8;
  transition: opacity 0.12s ease;
  transform: translate3d(0, 0, 0);
}
</style>
