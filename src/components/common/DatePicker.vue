<template>
  <div class="date-picker">
    <van-popup
      :show="modelValue"
      round
      position="bottom"
      :style="{ maxHeight: '50%' }"
      @update:show="$emit('update:modelValue', $event)"
    >
      <van-date-picker
        v-model="currentDate"
        :min-date="minDate"
        :max-date="maxDate"
        :title="title"
        :confirm-button-text="t('BUTTONS.CONFIRM')"
        :cancel-button-text="t('BUTTONS.CANCEL')"
        @confirm="onConfirm"
        @cancel="onCancel"
      />
    </van-popup>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  minDate: {
    type: Date,
    required: true
  },
  maxDate: {
    type: Date,
    required: true
  },
  title: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['update:modelValue', 'confirm', 'cancel'])

const currentDate = ref([new Date().getFullYear(), new Date().getMonth() + 1, new Date().getDate()])

const formatDate = (year, month, day) => {
  const formattedMonth = String(parseInt(month)).padStart(2, '0')
  const formattedDay = String(parseInt(day)).padStart(2, '0')
  return `${year}-${formattedMonth}-${formattedDay}`
}

const onConfirm = value => {
  const [year, month, day] = value.selectedValues
  const formattedDate = formatDate(year, month, day)
  emit('confirm', formattedDate)
  emit('update:modelValue', false)
}

const onCancel = () => {
  emit('cancel')
  emit('update:modelValue', false)
}
</script>

<style lang="scss" scoped>
.date-picker {
  :deep(.van-popup) {
    // background-color: $bg-dark-3;
    background-color: #fff;

    .van-picker {
      // background-color: $bg-dark-3;
      // color: #fff;

      background-color: #fff;
      color: #000;

      .van-picker__toolbar {
        // background-color: $bg-dark-3;
        background-color: #fff;
        border-bottom: 1px solid rgb(255 255 255 / 10%);

        .van-picker__title {
          // color: #fff;
          color: #000;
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
          color: #000;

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
