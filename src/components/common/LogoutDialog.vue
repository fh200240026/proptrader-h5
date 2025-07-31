<template>
  <teleport to="body">
    <base-dialog :model-value="modelValue" @update:modelValue="$emit('update:modelValue', $event)">
      <div class="logout-dialog-content">
        <div class="title">{{ t('ME.LOGOUT_DIALOG.TITLE') }}</div>
        <div class="message">{{ t('ME.LOGOUT_DIALOG.MESSAGE') }}</div>
        <div class="buttons">
          <van-button class="btn cancel" @click="handleCancel">
            {{ t('ME.LOGOUT_DIALOG.CANCEL') }}
          </van-button>
          <van-button class="btn confirm" :loading="loading" @click="handleConfirm">
            {{ t('ME.LOGOUT_DIALOG.CONFIRM') }}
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
import { useI18n } from 'vue-i18n'
import { ROUTES } from '@/constants/routes'
import { logoutApi } from '@/server/api/logout'
import { showToast } from 'vant'
import { keepAliveViewsManager } from '@/composables/useKeepAliveViews'

const { t } = useI18n()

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

    // 销毁HomeMain组件的keepAlive缓存
    keepAliveViewsManager.remove(ROUTES.HOME_MAIN)
    console.log('已移除HomeMain组件的keepAlive缓存')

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

  // border-radius: 30px;
  // background: url('@/assets/images/bg_tanchuang@2x(1).png') 100% no-repeat;
  // background-size: 100% 100%;

  // background: linear-gradient(180deg, #ffc2a0 0%, #fff 32%);
  opacity: 1;
  transition: opacity 0.3s ease-out;
  overflow: auto;
  border-radius: 16px;
  border: 1px solid rgb(255 255 255 / 10%);
  background: rgb(255 255 255 / 4%);
  backdrop-filter: blur(35.7px);

  &::before {
    position: absolute;
    top: -94px;
    left: -93px;
    z-index: -1;
    width: 187px;
    height: 187px;
    background: #6daaff;
    content: '';
    filter: blur(108.5px);
  }

  .title {
    // color: $text-black-3;
    color: #fff;
    font-family: Arial-BoldMT;
    font-size: 20px;
    margin-bottom: 13px;
    text-align: center;
    flex-shrink: 0;
  }

  .message {
    // color: $text-black-2;
    color: #fff;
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
      border-radius: 10px;
      transition: opacity 0.2s ease;

      &:active {
        opacity: 0.8;
      }

      &.cancel {
        color: $text-black-1;
        border: 0.95px solid $text-gray-2;
      }

      &.confirm {
        background: $primary-color;
        color: $text-white-0;
      }
    }
  }
}
</style>
