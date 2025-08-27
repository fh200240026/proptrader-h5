<template>
  <div class="number-input">
    <van-field
      :readonly="!type"
      :type="type"
      :class="{
        error: !!error
      }"
      :error="error"
      :model-value="modelValue"
      :placeholder="placeholder"
      @update:model-value="$emit('update:modelValue', $event)"
      @click="$emit('click', $event)"
      @input="$emit('input', $event)"
      @blur="$emit('blur', $event)"
      v-bind="$attrs"
    >
      <template #left-icon>
        <slot name="left-icon"></slot>
      </template>
      <template #input v-if="!type">
        <div class="input-wrapper">
          <span class="input-text">{{ modelValue }}</span>
          <span v-if="!modelValue" class="placeholder">{{ placeholder }}</span>
          <span v-if="isActive" class="cursor-blink"></span>
        </div>
      </template>
      <template #extra>
        <slot name="extra"></slot>
      </template>
    </van-field>
  </div>
</template>

<script setup>
defineOptions({
  inheritAttrs: false
})

defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },
  placeholder: {
    type: String,
    default: ''
  },
  error: {
    type: [String, Boolean],
    default: false
  },
  isActive: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    default: ''
  }
})

defineEmits(['update:modelValue', 'click', 'input', 'blur'])
</script>

<style lang="scss" scoped>
.number-input {
  position: relative;
  display: flex;
  flex: 1;

  :deep(.van-field) {
    height: 44px;
    padding: 0 16px;
    background: rgb(255 255 255 / 10%);
    border-radius: 13px;

    &.error {
      border: 1px solid $error-color;
    }

    &::after {
      display: none;
    }

    .van-field__label {
      display: none;
    }

    .van-cell__value {
      flex: 1;
    }

    .van-field__body {
      height: 100%;
    }

    .van-field__control {
      height: 44px;
      background: transparent;
      color: $text-white-0;
      font-size: 14px;
      line-height: 44px;

      &::placeholder {
        color: $text-gray-1;
        font-size: 12px;
      }

      &:not(:placeholder-shown) {
        font-family: $font-family-bold;
      }
    }

    .van-field__error-message {
      position: absolute;
      bottom: -18px;
      left: -10px;
      color: $error-color;
      font-size: 12px;
      white-space: nowrap;
    }
  }
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;

  .input-text {
    color: $text-white-0;
    font-family: $font-family-bold;
    font-size: 14px;
  }

  .placeholder {
    position: absolute;
    left: 0;
    display: -webkit-box;
    display: flex;
    align-items: center;
    width: 100%;
    height: 100%;
    color: $text-gray-1;
    font-size: 13px;
    line-height: 18px;
    min-height: 36px;
    pointer-events: none;
    overflow: hidden;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    text-overflow: ellipsis;
  }

  .cursor-blink {
    display: inline-block;
    width: 2px;
    height: 16px;
    margin-left: 0;
    background-color: $text-white-0;
    animation: blink 1s infinite;
  }
}

@keyframes blink {
  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0;
  }
}
</style>
