<template>
  <teleport to="#app">
    <van-number-keyboard
      :show="show"
      theme="custom"
      :extra-key="['00', '.']"
      close-button-text="return"
      @blur="onBlur"
      @input="onInput"
      @delete="onDelete"
    />
  </teleport>
</template>

<script setup>
const props = defineProps({
  show: {
    type: Boolean,
    default: false
  },
  maxLength: {
    type: Number,
    default: 7
  },
  maxDecimal: {
    type: Number,
    default: 2
  },
  modelValue: {
    type: String,
    default: ''
  },
  minAmount: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['update:modelValue', 'update:show', 'validate', 'input'])

// 处理数字输入
const onInput = value => {
  // 如果输入的是小数点
  if (value === '.') {
    // 如果已经有小数点，则不处理
    if (props.modelValue.includes('.')) return
    // 如果还没有数字，则在前面补0
    if (!props.modelValue) {
      emit('update:modelValue', '0.')
      emit('input', '0.')
      return
    }
    emit('update:modelValue', props.modelValue + '.')
    emit('input', props.modelValue + '.')
    return
  }

  // 处理数字输入
  const currentValue = props.modelValue || ''
  const [intPart, decimalPart] = currentValue.split('.')

  // 如果有小数部分且已经有指定位数小数，则不再接受输入
  if (decimalPart && decimalPart.length >= props.maxDecimal) return

  // 如果是整数部分
  let newValue = ''
  if (!currentValue.includes('.')) {
    // 限制整数部分最大长度
    if (currentValue.length >= props.maxLength) return
    newValue = (currentValue + value).replace(/^0+/, '') || '0'
    emit('update:modelValue', newValue)
    emit('input', newValue)
  } else {
    newValue = currentValue + value
    emit('update:modelValue', newValue)
    emit('input', newValue)
  }

  // 检查最小金额
  if (props.minAmount) {
    const amount = parseFloat(newValue)
    emit('validate', amount)
  }
}

// 处理删除
const onDelete = () => {
  if (!props.modelValue) return
  const newValue = props.modelValue.slice(0, -1)
  emit('update:modelValue', newValue)
  emit('input', newValue)

  // 删除后重新检查最小金额
  if (props.minAmount) {
    const amount = parseFloat(newValue)
    emit('validate', amount)
  }
}

// 处理关闭
const onBlur = () => {
  emit('update:show', false)
}
</script>

<style lang="scss" scoped>
.van-number-keyboard {
  padding-bottom: calc(env(safe-area-inset-bottom));
  padding-bottom: calc(constant(safe-area-inset-bottom));
}

:deep(.van-key) {
  background: $bg-dark-3;
  color: $text-white-0;
  font-size: 18px;
}

:deep(.van-key--active) {
  opacity: 0.8;
}
</style>
