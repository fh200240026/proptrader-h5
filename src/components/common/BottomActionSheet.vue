<template>
  <van-action-sheet
    v-bind="$attrs"
    :show="modelValue"
    :title="!showHeaderBtns ? title : undefined"
    class="bottom-action-sheet"
    :closeable="false"
    @click-overlay="$emit('update:modelValue', false)"
    @update:show="$emit('update:modelValue', $event)"
  >
    <div v-if="showHeaderBtns" class="sheet-header">
      <div class="cancel-btn" @click="onCancel">{{ cancelText }}</div>
      <div class="title">{{ title }}</div>
      <div class="confirm-btn" @click="onConfirm">{{ confirmText }}</div>
    </div>
    <div class="content">
      <template v-if="$slots.default">
        <slot></slot>
        <!-- <div class="action-buttons" v-if="multiple">
          <van-button class="confirm-button" @click="onConfirm">{{ confirmText }}</van-button>
        </div> -->
      </template>
      <template v-else-if="options && options.length">
        <div
          v-for="(option, index) in options"
          :key="index"
          class="option-item"
          :class="{
            active: multiple
              ? selectedValues.includes(option.value)
              : option.value === selectedValue
          }"
          @click="onSelect(option)"
        >
          {{ option.label }}
          <van-icon
            v-if="multiple"
            :name="selectedValues.includes(option.value) ? 'checked' : 'circle'"
          />
        </div>
        <!-- <div class="action-buttons" v-if="multiple">
          <van-button class="confirm-button" @click="onConfirm">{{ confirmText }}</van-button>
        </div> -->
      </template>
      <div v-else class="empty-content">
        {{ emptyText }}
      </div>
      <div
        v-if="!$slots.default || !multiple"
        class="cancel-item"
        :class="{ active: touchedCancel }"
        @touchstart="touchedCancel = true"
        @touchend="touchedCancel = false"
        @touchcancel="touchedCancel = false"
        @click="onCancel"
      >
        {{ cancelText }}
      </div>
    </div>
  </van-action-sheet>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  title: {
    type: String
  },
  options: {
    type: Array,
    default: () => []
  },
  emptyText: {
    type: String,
    default: () => {
      const { t } = useI18n()
      return t('COMMON.NO_DATA')
    }
  },
  cancelText: {
    type: String,
    default: () => {
      const { t } = useI18n()
      return t('BUTTONS.CANCEL')
    }
  },
  confirmText: {
    type: String,
    default: () => {
      const { t } = useI18n()
      return t('BUTTONS.CONFIRM')
    }
  },
  selectedValue: {
    type: [String, Number],
    default: ''
  },
  selectedValues: {
    type: Array,
    default: () => []
  },
  multiple: {
    type: Boolean,
    default: false
  },
  showHeaderBtns: {
    type: Boolean,
    default: false
  }
})

const touchedValue = ref('')
const touchedCancel = ref(false)
const localSelectedValues = ref([])

watch(
  () => props.selectedValues,
  newVal => {
    localSelectedValues.value = [...newVal]
  },
  { immediate: true }
)

const emit = defineEmits(['update:modelValue', 'select', 'confirm'])

const onSelect = option => {
  if (props.multiple) {
    const index = localSelectedValues.value.indexOf(option.value)
    if (index === -1) {
      localSelectedValues.value.push(option.value)
    } else {
      localSelectedValues.value.splice(index, 1)
    }
  } else {
    emit('select', option)
    emit('update:modelValue', false)
  }
}

const onConfirm = () => {
  if (props.multiple) {
    emit('confirm', localSelectedValues.value)
    emit('update:modelValue', false)
  }
}

const onCancel = () => {
  emit('update:modelValue', false)
}
</script>

<style lang="scss" scoped>
.bottom-action-sheet {
  :deep(.van-action-sheet__header) {
    height: auto;
    padding: 16px;
    color: $primary-color;
    font-family: $font-family-bold;
    font-size: 16px;
    text-align: center;
  }

  .sheet-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;
    background: #fff;

    .cancel-btn {
      color: #666;
      font-size: 14px;
      cursor: pointer;

      &:active {
        opacity: 0.8;
      }
    }

    .title {
      flex: 1;
      color: #333;
      font-family: $font-family-bold;
      font-size: 16px;
      text-align: center;
    }

    .confirm-btn {
      color: $primary-color;
      font-size: 14px;
      cursor: pointer;

      &:active {
        opacity: 0.8;
      }
    }
  }

  .content {
    padding: 0 0 16px;
    max-height: 400px;
    overflow-y: auto;
  }

  .option-item {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 80px;
    padding: 14px 16px;
    color: $text-black-3;
    font-size: 14px;
    cursor: pointer;

    &.active,
    &:active {
      color: $primary-color;
    }

    &:not(:last-child)::after {
      position: absolute;
      bottom: 0;
      left: 50%;
      width: 335px;
      height: 1px;
      background: $text-gray-2;
      content: '';
      transform: translateX(-50%) scaleY(0.5);
    }

    :deep(.van-icon) {
      color: $primary-color;
      font-size: 20px;
    }
  }

  .action-buttons {
    padding: 16px;
    text-align: center;

    .confirm-button {
      width: 200px;
      height: 44px;
      background: $primary-color;
      color: #fff;
      font-family: $font-family-bold;
      border: none;
      border-radius: 22px;

      &:active {
        opacity: 0.8;
      }
    }
  }

  .cancel-item {
    position: relative;
    padding: 14px 16px;
    background: $text-white-0;
    color: $text-black-0;
    font-size: 14px;
    text-align: center;
    margin-top: 8px;
    cursor: pointer;

    &.active {
      color: $primary-color;
    }
  }

  .empty-content {
    padding: 20px 16px;
    color: $text-black-2;
    font-size: 14px;
    text-align: center;
  }
}
</style>
