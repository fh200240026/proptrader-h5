<template>
  <div class="country-picker">
    <van-popup
      :show="modelValue"
      round
      position="bottom"
      :style="{ maxHeight: '50%' }"
      @update:show="$emit('update:modelValue', $event)"
    >
      <van-picker
        :columns="columns"
        @confirm="onConfirm"
        @cancel="onCancel"
        :title="t('PICKERS.COUNTRY')"
        :confirm-button-text="t('BUTTONS.CONFIRM')"
        :cancel-button-text="t('BUTTONS.CANCEL')"
        show-toolbar
      />
    </van-popup>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  columns: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['update:modelValue', 'confirm', 'cancel'])

const onConfirm = (value, index) => {
  emit('confirm', value, index)
  emit('update:modelValue', false)
}

const onCancel = () => {
  emit('cancel')
  emit('update:modelValue', false)
}
</script>

<style lang="scss" scoped>
.country-picker {
  :deep(.van-popup) {
    background-color: $bg-dark-3;

    .van-picker {
      background-color: $bg-dark-3;
      color: #fff;

      .van-picker__toolbar {
        background-color: $bg-dark-3;
        border-bottom: 1px solid rgb(255 255 255 / 10%);

        .van-picker__title {
          color: #fff;
        }

        .van-picker__cancel,
        .van-picker__confirm {
          color: $primary-color;
          font-family: AppleSDGothicNeo-SemiBold;
        }
      }

      .van-picker__columns {
        .van-picker-column__item {
          color: #fff;

          &--selected {
            color: $primary-color;
            font-family: AppleSDGothicNeo-SemiBold;
          }
        }
      }
    }
  }
}
</style>
