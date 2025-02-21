<template>
  <teleport to="body">
    <base-dialog :model-value="modelValue" @update:model-value="$emit('update:modelValue', $event)">
      <div class="continue-dialog-content">
        <div class="title">80% of your trading profits</div>
        <div class="message">
          <p>
            Once you successfully complete the challenge and earn profits, you can receive 80% of
            your trading profits plus a full refund of your challenge fee.
          </p>
          <p>Are you sure you want to give up on this opportunity?</p>
        </div>
        <div class="buttons">
          <van-button class="btn confirm" @click="handleConfirm">Continue</van-button>
          <div class="btn cancel" @click="handleCancel">Leave</div>
        </div>
      </div>
    </base-dialog>
  </teleport>
</template>

<script setup>
import BaseDialog from './BaseDialog.vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  }
})

const emit = defineEmits(['update:modelValue', 'confirm', 'cancel'])

const handleCancel = () => {
  emit('cancel')
}

const handleConfirm = () => {
  emit('confirm')
}
</script>

<style lang="scss" scoped>
.continue-dialog-content {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  width: 300px;
  height: 300px;
  padding: 25px 16px 16px;
  background: url('@/assets/images/continue-dialog-background@2x.png') 100% no-repeat;
  background-size: 100% 100%;
  opacity: 1;
  transition: opacity 0.3s ease-out;

  .title {
    top: 25px;
    width: 200px;
    color: $primary-color;
    color: #f15c43;
    font-family: $font-family-sf-black;
    font-size: 22px;
    font-weight: 900;
    text-align: center;
    margin-bottom: 15px;
    flex-shrink: 0;
    line-height: 24px;
    letter-spacing: 0;
    font-variation-settings: 'opsz' auto;
    text-shadow:
      -2px -2px 0 #fff,
      2px -2px 0 #fff,
      -2px 2px 0 #fff,
      2px 2px 0 #fff;
  }

  .message {
    color: $text-black-2;
    font-size: 13px;
    line-height: 16px;
    text-align: left;

    p {
      margin-bottom: 8px;
    }
  }

  .buttons {
    display: flex;
    flex-direction: column;
    margin-top: 15px;
    width: 250px;

    .btn {
      width: 100%;
      height: 44px;
      font-family: $font-family-sf-medium;
      font-size: 16px;
      border: none;
      border-radius: 22px;
      transition: opacity 0.2s ease;

      &:active {
        opacity: 0.8;
      }

      &.cancel {
        margin-top: 10px;
        height: auto;
        background: transparent;
        color: $text-gray-3;
        text-align: center;
      }

      &.confirm {
        background: $primary-color;
        color: $text-white-0;
        font-family: $font-family-sf-bold;
        font-size: 18px;
        font-weight: bold;
      }
    }
  }
}
</style>
