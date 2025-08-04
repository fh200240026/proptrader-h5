<template>
  <div class="base-dialog-container" v-show="modelValue">
    <van-popup
      :show="modelValue"
      @update:show="$emit('update:modelValue', $event)"
      round
      :closeable="false"
      class="base-dialog"
      position="center"
    >
      <div class="dialog-wrapper">
        <slot></slot>
        <img
          v-if="type === 'type1' && showClose"
          class="close-icon"
          src="@/assets/images/icon_close@2x.png"
          @click="$emit('update:modelValue', false)"
        />
        <van-icon
          v-else-if="type === 'type2' && showClose"
          name="cross"
          class="close-icon-type2"
          @click="$emit('update:modelValue', false)"
        />
      </div>
    </van-popup>
  </div>
</template>

<script setup>
defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  type: {
    type: String,
    default: 'type1',
    validator: value => ['type1', 'type2'].includes(value)
  },
  showClose: {
    type: Boolean,
    default: true
  }
})

defineEmits(['update:modelValue'])
</script>

<style lang="scss" scoped>
.base-dialog-container {
  position: relative;
  z-index: 3001;
}

.base-dialog {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  // width: calc(100vw - 80px);

  width: 100%;
  height: 100vh;
  background: transparent;
  max-width: 335px;

  :deep(.van-popup) {
    height: auto;
    background: transparent;
    overflow: visible;
  }
}

.dialog-wrapper {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: env(safe-area-inset-bottom);
  margin-bottom: constant(safe-area-inset-bottom);
}

.close-icon {
  position: absolute;
  top: -40px;
  right: 0;
  z-index: 2999;
  width: 28px;
  height: 28px;
  cursor: pointer;
}

.close-icon-type2 {
  position: absolute;
  top: 13px;
  right: 13px;
  z-index: 2999;
  color: #fff;
  font-size: 18px;
}
</style>
