<!-- 优惠券选择弹窗组件 -->
<template>
  <el-dialog
    v-model="dialogVisible"
    :title="title"
    width="500px"
    class="coupon-dialog"
    @close="handleClose"
  >
    <div class="coupon-list">
      <template v-if="options.length">
        <div
          v-for="option in options"
          :key="option.value"
          class="coupon-item"
          :class="{
            selected: selectedCoupons.some(c => c.id === option.coupon.id),
            disabled: option.disabled
          }"
          @click="!option.disabled && handleCouponSelect(option)"
        >
          <div class="left-part">
            <div class="type">{{ option.label }}</div>
            <div class="name">Coupon</div>
          </div>
          <div class="right-part">
            <div class="account-size">
              <div class="label">Account Size</div>
              <div class="value">${{ option.coupon.accountSize || 'Applicable' }}</div>
            </div>
            <div class="expire-time">
              <div class="label">Expire Time</div>
              <div class="value">{{ option.coupon.expirationTime }}</div>
            </div>
          </div>
        </div>
      </template>
      <div v-else class="empty-content">No coupons available for this account</div>
    </div>
  </el-dialog>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    default: 'Select Coupon'
  },
  options: {
    type: Array,
    default: () => []
  },
  value: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update:modelValue', 'select', 'close'])

// 内部状态
const dialogVisible = ref(props.modelValue)
const selectedCoupons = ref([...props.value])

// 监听外部modelValue变化
watch(
  () => props.modelValue,
  newVal => {
    dialogVisible.value = newVal
  }
)

// 监听内部dialogVisible变化
watch(
  () => dialogVisible.value,
  newVal => {
    emit('update:modelValue', newVal)
    if (!newVal) {
      emit('close')
    }
  }
)

// 监听外部value变化
watch(
  () => props.value,
  newVal => {
    selectedCoupons.value = [...newVal]
  }
)

// 处理关闭
const handleClose = () => {
  emit('close')
}

// 处理优惠券选择
const handleCouponSelect = option => {
  const index = selectedCoupons.value.findIndex(c => c.id === option.coupon.id)

  if (index === -1) {
    // 如果要选择的券是不可叠加的，先清空已选择的券
    if (option.coupon.overlayState === 0) {
      selectedCoupons.value = [option.coupon]
    } else {
      // 如果已经选择了不可叠加的券，则不允许再选择其他券
      const hasSelectedNonOverlay = selectedCoupons.value.some(c => c.overlayState === 0)
      if (!hasSelectedNonOverlay) {
        selectedCoupons.value.push(option.coupon)
      }
    }
  } else {
    // 移除选中的优惠券
    selectedCoupons.value.splice(index, 1)
  }

  // 向父组件发送选择事件
  emit('select', selectedCoupons.value)
}
</script>

<style lang="scss" scoped>
:deep(.el-dialog.coupon-dialog) {
  .el-dialog__body {
    padding: 0;
    max-height: 400px;
    overflow-y: auto;
  }
}

.coupon-list {
  padding: 16px;
}

.coupon-item {
  position: relative;
  display: flex;
  height: 110px;
  margin-bottom: 12px;
  background: url('@/assets/images/bg_coupon_new.png') no-repeat center/cover;
  border-radius: 13px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;

  &.selected {
    border: 4px solid $primary-color-pc;
    opacity: 1;

    &::after {
      position: absolute;
      right: 0;
      bottom: 0;
      padding: 5px;
      color: $primary-color-pc;
      font-size: 32px;
      content: '\2713'; /* 对勾符号 */
      line-height: 1;
    }
  }

  &.disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
    filter: grayscale(30%);
  }

  .left-part {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 55%;
    padding: 15px 0;

    .type {
      color: #ffe5b4;
      font-family: sans-serif;
      font-size: 26px;
      font-weight: bold;
      line-height: 37px;
    }

    .name {
      position: absolute;
      bottom: 15px;
      color: #fff;
      font-size: 13px;
      line-height: 15px;
      margin-top: 4px;

      &::before,
      &::after {
        position: absolute;
        top: 50%;
        width: 38px;
        height: 1px;
        content: '';
        background: linear-gradient(90deg, transparent 0%, #fff 20%, #fff 80%, transparent 100%);
      }

      &::before {
        right: calc(100% + 8px);
        transform: scaleX(-1);
      }

      &::after {
        left: calc(100% + 8px);
      }
    }
  }

  .right-part {
    display: flex;
    flex-direction: column;
    justify-content: center;
    flex: 1;
    padding: 15px 20px;

    .account-size,
    .expire-time {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 2px;
      margin-bottom: 10px;

      .label {
        color: rgb(255 255 255 / 80%);
        font-size: 10px;
        line-height: 13px;
      }

      .value {
        color: #fff;
        font-size: 10px;
        line-height: 13px;
        text-align: center;
        white-space: nowrap;
      }
    }

    .account-size {
      display: flex;
      align-items: center;
      gap: 5px;

      .value {
        font-family: sans-serif;
        font-size: 16px;
        font-weight: bold;
        line-height: 19px;
      }
    }

    .expire-time {
      margin-bottom: 0;
    }
  }
}

.empty-content {
  padding: 20px 16px;
  color: #999;
  font-size: 14px;
  text-align: center;
}
</style>
