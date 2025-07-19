<template>
  <div class="single-picker">
    <van-popup
      :show="modelValue"
      round
      position="bottom"
      :style="{ maxHeight: '50%' }"
      @update:show="$emit('update:modelValue', $event)"
    >
      <van-picker
        :columns="formattedColumns"
        :title="title"
        :confirm-button-text="t('BUTTONS.CONFIRM')"
        :cancel-button-text="t('BUTTONS.CANCEL')"
        show-toolbar
        @confirm="onConfirm"
        @cancel="onCancel"
      />
    </van-popup>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  columns: {
    type: Array,
    required: true
  },
  title: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['update:modelValue', 'confirm', 'cancel'])

// 格式化列数据
const formattedColumns = computed(() => {
  return props.columns.map(item => {
    if (typeof item === 'string' || typeof item === 'number') {
      return {
        text: item,
        value: item
      }
    }
    return item
  })
})

const onConfirm = value => {
  const selectedValue = value.selectedValues[0]
  emit('confirm', selectedValue)
  emit('update:modelValue', false)
}

const onCancel = () => {
  emit('cancel')
  emit('update:modelValue', false)
}
</script>

<style lang="scss" scoped>
.single-picker {
  :deep(.van-popup) {
    // background-color: $bg-dark-3;

    .van-picker {
      // background-color: $bg-dark-3;

      // color: #fff;
      color: #333;

      .van-picker__toolbar {
        // background-color: $bg-dark-3;
        border-bottom: 1px solid rgb(255 255 255 / 10%);

        .van-picker__title {
          // color: #fff;
          color: #333;
        }

        .van-picker__cancel,
        .van-picker__confirm {
          color: $primary-color;
          font-family: AppleSDGothicNeo-SemiBold;
        }
      }

      .van-picker__columns {
        .van-picker-column__item {
          // color: #fff;
          color: #666;

          &--selected {
            color: $primary-color;
            font-family: AppleSDGothicNeo-SemiBold;
            background-color: #f5f5f5;
          }
        }
      }
    }
  }
}
</style>
