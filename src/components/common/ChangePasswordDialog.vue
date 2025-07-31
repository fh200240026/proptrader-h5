<template>
  <teleport to="body">
    <base-dialog :model-value="modelValue" @update:model-value="$emit('update:modelValue', $event)">
      <div class="change-password-dialog">
        <div class="title">
          {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.TITLE') }}
        </div>

        <div class="content">
          <!-- 新密码输入框 -->
          <div class="input-row">
            <div class="label">
              {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.NEW_PASSWORD') }}
            </div>
            <div class="input-wrapper">
              <van-field
                v-model="newPassword"
                :type="showPassword ? 'text' : 'password'"
                :placeholder="
                  t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.PLACEHOLDERS.PASSWORD')
                "
                :error="passwordError"
                :error-message="
                  passwordError
                    ? t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.INVALID_PASSWORD')
                    : ''
                "
                @input="validatePassword"
                @focus="passwordError = false"
              >
                <template #right-icon>
                  <img
                    :src="showPassword ? showIcon : hideIcon"
                    class="password-toggle"
                    :class="{ 'password-hide': !showPassword, 'password-display': showPassword }"
                    @click="showPassword = !showPassword"
                  />
                </template>
              </van-field>
            </div>
          </div>

          <!-- 确认密码输入框 -->
          <div class="input-row">
            <div class="label">
              {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.CONFIRM_PASSWORD') }}
            </div>
            <div class="input-wrapper">
              <van-field
                id="password"
                v-model="confirmPassword"
                :type="showConfirmPassword ? 'text' : 'password'"
                :placeholder="
                  t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.PLACEHOLDERS.PASSWORD')
                "
                :error="confirmError"
                :error-message="
                  confirmError
                    ? t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.PASSWORD_MISMATCH')
                    : ''
                "
                @input="validateConfirm"
                @focus="confirmError = false"
              >
                <template #right-icon>
                  <img
                    :src="showConfirmPassword ? showIcon : hideIcon"
                    class="password-toggle"
                    :class="{
                      'password-hide': !showConfirmPassword,
                      'password-display': showConfirmPassword
                    }"
                    @click="showConfirmPassword = !showConfirmPassword"
                  />
                </template>
              </van-field>
            </div>
          </div>

          <!-- 密码规则提示 -->
          <div class="password-rules">
            {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.PASSWORD_RULES') }}
          </div>

          <!-- 按钮组 -->
          <div class="button-group">
            <van-button class="cancel-btn" :loading="confirmLoading" @click="handleCancel">
              {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.CANCEL') }}
            </van-button>
            <van-button
              type="primary"
              class="confirm-btn"
              :loading="confirmLoading"
              @click="handleConfirm"
            >
              {{ t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.CONFIRM') }}
            </van-button>
          </div>
        </div>
      </div>
    </base-dialog>
  </teleport>
</template>

<script setup>
import { ref, watch } from 'vue'
import { showToast } from 'vant'
import BaseDialog from './BaseDialog.vue'
import { useI18n } from 'vue-i18n'
import { updateMainPasswordApi } from '@/server/api/update-main-password'
import { updateInvestPasswordApi } from '@/server/api/update-invest-password'
import { REGEX } from '@/constants/validation'

const { t } = useI18n()

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  type: {
    type: String,
    default: ''
  },
  login: {
    type: [String, Number],
    required: false,
    default: ''
  }
})

// 监听弹窗关闭
watch(
  () => props.modelValue,
  newValue => {
    if (!newValue) {
      resetForm()
    }
  }
)

const emit = defineEmits(['update:modelValue', 'password-updated'])

// 图标资源
const showIcon = new URL('@/assets/images/icon_display@2x.png', import.meta.url).href
const hideIcon = new URL('@/assets/images/icon_hide@2x.png', import.meta.url).href

const showPassword = ref(false)
const showConfirmPassword = ref(false)
const newPassword = ref('')
const confirmPassword = ref('')
const confirmLoading = ref(false)
const passwordError = ref(false)
const confirmError = ref(false)

// 验证密码
const validatePassword = () => {
  if (!newPassword.value) {
    passwordError.value = false
    return
  }
  passwordError.value = !REGEX.MAIN_PASSWORD.test(newPassword.value)
  validateConfirm()
}

// 验证确认密码
const validateConfirm = () => {
  if (!confirmPassword.value) {
    confirmError.value = false
    return
  }
  if (confirmPassword.value) {
    confirmError.value = newPassword.value !== confirmPassword.value
  } else {
    confirmError.value = false
  }
}

// 监听密码变化
watch(newPassword, validatePassword)
watch(confirmPassword, validateConfirm)

const handleCancel = () => {
  emit('update:modelValue', false)
}

const handleConfirm = async () => {
  if (confirmLoading.value) return
  if (passwordError.value || confirmError.value || !newPassword.value) {
    showToast({
      message: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.INVALID_PASSWORD'),
      position: 'middle'
    })
    return
  }

  try {
    confirmLoading.value = true
    if (!props.login) {
      throw new Error('Account login is required')
    }

    if (props.type === 'master') {
      await updateMainPasswordApi(props.login, newPassword.value)
    } else if (props.type === 'readonly') {
      await updateInvestPasswordApi(props.login, newPassword.value)
    }
    showToast({
      message: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.SUCCESS'),
      position: 'middle'
    })
    emit('password-updated')
    emit('update:modelValue', false)
  } catch (error) {
    console.error('Failed to change password:', error)
    showToast({
      message: t('ACCOUNT_LIST.CREDENTIALS_DIALOG.CHANGE_PASSWORD_DIALOG.ERROR'),
      position: 'middle'
    })
  } finally {
    confirmLoading.value = false
  }
}

const resetForm = () => {
  newPassword.value = ''
  confirmPassword.value = ''
  showPassword.value = false
  showConfirmPassword.value = false
  passwordError.value = false
  confirmError.value = false
}
</script>

<style lang="scss" scoped>
.change-password-dialog {
  width: 295px;
  padding: 20px 15px;

  // border-radius: 30px;
  // background: url('@/assets/images/bg_tanchuang@2x(1).png') 100% no-repeat;
  // background-size: 100% 100%;

  // background: linear-gradient(180deg, #ffc2a0 0%, #fff 32%);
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
    margin-bottom: 20px;

    // color: $text-black-3;
    color: #fff;
    font-family: $font-family-bold;
    font-size: 20px;
    text-align: center;
  }

  .content {
    .input-row {
      margin-bottom: 20px;

      .label {
        margin-bottom: 8px;

        // color: $text-black-2;
        color: #fff;
        font-size: 14px;
      }

      .input-wrapper {
        :deep(.van-field) {
          height: 50px;
          padding: 0 12px;
          background: transparent;
          border-radius: 12px;

          // border: 1px solid #ffb58a;
          border: 1px solid $primary-light-blue;
          background-color: #fff;

          &::after {
            display: none;
          }

          .van-field__right-icon {
            display: flex;
            align-items: center;
            height: 50px;
          }

          .van-field__control {
            height: 44px;
            color: $text-black-2;
            font-size: 13px;
            line-height: 44px;

            &::placeholder {
              color: $text-gray-2;
            }
          }
        }

        :deep(.van-field--error) {
          .van-field__control {
            color: $error-color;
          }
        }

        :deep(.van-field__error-message) {
          bottom: -15px;
          left: 0;
          font-size: 12px;
        }

        :deep(.password-toggle) {
          cursor: pointer;
        }

        :deep(.password-hide) {
          width: 14px;
          height: 13px;
        }

        :deep(.password-display) {
          width: 15px;
          height: 10px;
        }
      }
    }

    .password-rules {
      margin-bottom: 20px;
      padding: 0 5px;
      color: $text-gray-2;
      font-size: 12px;
      line-height: 1.4;
    }

    .button-group {
      display: flex;
      gap: 12px;

      .van-button {
        flex: 1;
        height: 36px;
        font-family: $font-family-semibold;
        font-size: 13px;
        border: none;
        border-radius: 10px;
      }

      .cancel-btn {
        background: $bg-white-0;
        color: $primary-color;
      }
    }
  }
}
</style>
