<template>
  <div class="checkbox-group-wapper">
    <div
      v-for="item in list"
      :key="item.value"
      :class="['checkbox-item', { active: value.includes(item.value) }]"
      @click="handleCheck(item)"
    >
      <div
        class="check-icon"
        :style="{ borderColor: item.color || '#ffffff', color: item.color || '#ffffff' }"
      >
        <el-icon v-if="value.includes(item.value)"><Check /></el-icon>
      </div>
      {{ item.label }}
    </div>
  </div>
</template>

<script setup>
import { Check } from '@element-plus/icons-vue'
const props = defineProps({
  value: {
    type: Array,
    default: []
  },
  list: {
    type: Array,
    default: () => []
  }
})

const emits = defineEmits(['update:value'])

const value = computed({
  get() {
    return props.value
  },
  set(val) {
    emits('update:value', val)
  }
})

const handleCheck = item => {
  if (value.value.includes(item.value)) {
    value.value = value.value.filter(i => i !== item.value)
  } else {
    value.value.push(item.value)
  }
}
</script>

<style lang="scss" scoped>
.checkbox-group-wapper {
  display: flex;
  align-items: center;
  gap: 40px;
  .checkbox-item {
    display: flex;
    align-items: center;
    font-size: 16px;
    color: #fff;
    font-weight: 500;
    cursor: pointer;
    .check-icon {
      width: 24px;
      height: 24px;
      border-radius: 4px;
      margin-right: 16px;
      border: 1px solid #ffffff;
      color: #fff;
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 16px;
    }
  }
}
</style>
