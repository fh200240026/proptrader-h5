<template>
  <teleport to="body">
    <base-dialog :model-value="modelValue" @update:modelValue="$emit('update:modelValue', $event)">
      <div class="logout-dialog-content" :class="{ 'fade-out': isLogoutSuccess }">
        <div class="title">{{ TEXTS.ME.LOGOUT_DIALOG.TITLE }}</div>
        <div class="message">{{ TEXTS.ME.LOGOUT_DIALOG.MESSAGE }}</div>
        <div class="buttons">
          <van-button class="btn cancel" @click="handleCancel">
            {{ TEXTS.ME.LOGOUT_DIALOG.CANCEL }}
          </van-button>
          <van-button class="btn confirm" :loading="loading" @click="handleConfirm">
            {{ TEXTS.ME.LOGOUT_DIALOG.CONFIRM }}
          </van-button>
        </div>
      </div>
    </base-dialog>
  </teleport>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import BaseDialog from './BaseDialog.vue'
import { TEXTS } from '@/constants/texts'
import { ROUTES } from '@/constants/routes'
import { logoutApi } from '@/server/api/logout'
import { showToast } from 'vant'

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  }
})

const emit = defineEmits(['update:modelValue', 'confirm'])
const router = useRouter()
const loading = ref(false)
const isLogoutSuccess = ref(false)

const handleCancel = () => {
  emit('update:modelValue', false)
}

const handleConfirm = async () => {
  loading.value = true
  try {
    await logoutApi()
    isLogoutSuccess.value = true
    emit('confirm')

    // 等待淡出动画完成后再关闭对话框和跳转
    setTimeout(() => {
      emit('update:modelValue', false)
      // 使用路由名称进行导航
      router.push({
        name: ROUTES.LOGIN,
        replace: true
      })
    }, 300)
  } catch (error) {
    console.error('Logout failed:', error)
    showToast('Network error')
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
.logout-dialog-content {
  display: flex;
  flex-direction: column;
  width: 295px;
  padding: 20px 15px;
  border-radius: 30px;
  background: url('@/assets/images/bg_tanchuang@2x(1).png') 100% no-repeat;
  background-size: 100% 100%;
  opacity: 1;
  transition: opacity 0.3s ease-out;

  &.fade-out {
    opacity: 0;
  }

  .title {
    color: $text-black-3;
    font-family: Arial-BoldMT;
    font-size: 20px;
    margin-bottom: 13px;
    text-align: center;
    flex-shrink: 0;
  }

  .message {
    color: $text-black-2;
    font-size: 14px;
    line-height: 16px;
    text-align: center;
  }

  .buttons {
    display: flex;
    justify-content: center;
    gap: 12px;
    margin-top: 20px;

    .btn {
      width: 128px;
      height: 40px;
      font-size: 14px;
      border: none;
      border-radius: 22px;
      transition: opacity 0.2s ease;

      &:active {
        opacity: 0.8;
      }

      &.cancel {
        color: $text-black-1;
        border: 0.5px solid $text-gray-1;
      }

      &.confirm {
        background: $primary-color;
        color: $text-white-0;
      }
    }
  }
}
</style>
