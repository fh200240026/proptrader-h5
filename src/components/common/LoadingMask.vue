<template>
  <teleport to="body">
    <div class="global-loading-mask" v-show="modelValue">
      <div class="loading-container">
        <div class="loading-spinner"></div>
        <div class="loading-text">{{ text }}</div>
      </div>
    </div>
  </teleport>
</template>

<script setup>
defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  text: {
    type: String,
    default: ''
  }
})

defineEmits(['update:modelValue'])
</script>

<style lang="scss">
.global-loading-mask {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgb(0 0 0 / 70%);

  .loading-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }

  .loading-spinner {
    width: 40px;
    height: 40px;
    border: 3px solid #fff;
    border-top-color: transparent;
    border-radius: 50%;
    animation: global-loading-spin 0.8s linear infinite;
  }

  .loading-text {
    color: #fff;
    font-size: 16px;
  }
}

@keyframes global-loading-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
