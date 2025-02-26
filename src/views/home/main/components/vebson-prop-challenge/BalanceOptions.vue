<template>
  <div
    class="balance-options"
    v-option-group="{
      value: selectedValue,
      onChange: handleChange
    }"
  >
    <div
      v-for="(option, index) in options"
      :key="option.key"
      class="option"
      :class="{ active: option.value === selectedValue }"
      :data-option="option.value"
    >
      <div class="option-value">{{ option.value }} {{ t('ADD_CHALLENGE.CURRENCY.USD') }}</div>
      <div v-if="option.promotions" class="option-detail">
        {{ option.promotions }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

defineProps({
  options: {
    type: Array,
    required: true
  },
  selectedValue: {
    type: [String, Number],
    required: true
  }
})

const emit = defineEmits(['update:selectedValue'])

const handleChange = value => {
  emit('update:selectedValue', Number(value))
}
</script>

<style lang="scss" scoped>
.balance-options {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 20px;

  .option {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    flex: 1;
    height: 52px;
    padding: 6px 16px;
    border-radius: 24px;
    max-width: 150px;
    background: #fff;
    cursor: pointer;

    .option-value {
      height: 20px;
      color: $text-black-1;
      font-family: $font-family-bold;
      font-size: 16px;
      margin-bottom: 3px;
    }

    .option-detail {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      width: 260px;
      max-width: 100%;
      height: 20px;
      color: $primary-color-2;
      font-size: 10px;

      &::before {
        content: '';
        padding-top: 3px;
        width: 100%;
        border-top: 1px solid #ddd;
        scale: 0.5;
      }

      &:empty::before {
        content: none;
      }
    }

    &.active {
      background: $primary-color-2;

      .option-value {
        color: $text-white-0;
      }

      .option-detail {
        color: $text-white-0;
      }
    }
  }
}
</style>
