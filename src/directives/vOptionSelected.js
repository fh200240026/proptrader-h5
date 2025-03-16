/**
 * 选项选中状态指令
 * 使用方式：v-option-selected="{ value: modelValue, selectedValue: optionValue }"
 * 当 value === selectedValue 时，会在元素右上角显示一个打钩图标
 *
 * 注意: 此功能已被整合到 vOptionGroup 指令中，推荐使用 vOptionGroup 的 showSelectedIcon 选项
 * 示例: v-option-group="{ value: selectedValue, onChange: handleChange, showSelectedIcon: true }"
 */

export const vOptionSelected = {
  mounted(el, binding) {
    el.dataset.vOptionSelected = ''
    updateSelectedIcon(el, binding.value)
  },

  updated(el, binding) {
    if (
      binding.value?.value !== binding.oldValue?.value ||
      binding.value?.selectedValue !== binding.oldValue?.selectedValue
    ) {
      updateSelectedIcon(el, binding.value)
    }
  },

  beforeUnmount(el) {
    // 移除选中图标以及数据属性
    const iconElement = el.querySelector('.v-option-selected-icon')
    if (iconElement) {
      el.removeChild(iconElement)
    }
    delete el.dataset.vOptionSelected
  }
}

/**
 * 更新选中状态图标
 */
function updateSelectedIcon(el, value) {
  // 如果没有提供值，则直接返回
  if (!value) return

  // 清除旧的图标元素
  const oldIcon = el.querySelector('.v-option-selected-icon')
  if (oldIcon) {
    el.removeChild(oldIcon)
  }

  // 比较当前值与选中值是否相等
  const isSelected = value.value === value.selectedValue

  // 设置选中状态
  el.dataset.selected = isSelected ? 'true' : 'false'

  // 如果选中，添加选中图标
  if (isSelected) {
    const iconWrapper = document.createElement('div')
    iconWrapper.className = 'v-option-selected-icon'

    // 创建图标元素
    const iconElement = document.createElement('div')
    iconElement.className = 'selected-icon-inner'

    // 将图标添加到包装器，然后添加到元素
    iconWrapper.appendChild(iconElement)
    el.appendChild(iconWrapper)

    // 确保元素使用相对定位，这样图标可以正确定位
    if (getComputedStyle(el).position === 'static') {
      el.style.position = 'relative'
    }
  }
}
