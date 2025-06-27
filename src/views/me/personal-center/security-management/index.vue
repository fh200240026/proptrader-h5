<template>
  <div class="security-management">
    <sub-page-layout :title="t('ME.SECURITY_MANAGEMENT.TITLE')">
      <div
        class="security-management-content-container"
        v-pseudo-class:before="'gradient-bg-header'"
      >
        <div class="form-wrapper">
          <!-- 旧密码 -->
          <div class="input-wrapper">
            <van-field
              v-model="formData.oldPassword"
              :placeholder="t('ME.SECURITY_MANAGEMENT.OLD_PASSWORD')"
              :error="!!oldPasswordError"
              :error-message="oldPasswordError"
              @focus="oldPasswordError = ''"
            >
              <template #label>
                <span class="required">*</span>
                {{ t('ME.SECURITY_MANAGEMENT.OLD_PASSWORD') }}
              </template>
            </van-field>
          </div>

          <!-- 新密码 -->
          <div class="input-wrapper">
            <van-field
              v-model="formData.newPassword"
              :placeholder="t('ME.SECURITY_MANAGEMENT.NEW_PASSWORD')"
              :error="!!newPasswordError"
              :error-message="newPasswordError"
              @focus="newPasswordError = ''"
            >
              <template #label>
                <span class="required">*</span>
                {{ t('ME.SECURITY_MANAGEMENT.NEW_PASSWORD') }}
              </template>
            </van-field>
          </div>

          <!-- 确认密码 -->
          <div class="input-wrapper">
            <van-field
              v-model="formData.confirmPassword"
              :placeholder="t('ME.SECURITY_MANAGEMENT.CONFIRM_PASSWORD')"
              :error="!!confirmPasswordError"
              :error-message="confirmPasswordError"
              @focus="confirmPasswordError = ''"
            >
              <template #label>
                <span class="required">*</span>
                {{ t('ME.SECURITY_MANAGEMENT.CONFIRM_PASSWORD') }}
              </template>
            </van-field>
          </div>
        </div>
      </div>
      <!-- 保存按钮 -->
      <van-button
        block
        class="save-btn"
        :loading="saveLoading"
        :disabled="!canSubmit || saveLoading"
        @click="handleSave"
      >
        {{ t('ME.SECURITY_MANAGEMENT.SAVE') }}
      </van-button>
    </sub-page-layout>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import { useI18n } from 'vue-i18n'
import { VALIDATION } from '@/constants/validation'
import { updatePasswordApi } from '@/server/api/update-password'

const router = useRouter()
const saveLoading = ref(false)
const oldPasswordError = ref('')
const newPasswordError = ref('')
const confirmPasswordError = ref('')
const { t } = useI18n()

const formData = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const canSubmit = computed(() => {
  return formData.oldPassword && formData.newPassword && formData.confirmPassword
})

// 验证表单
const validateForm = () => {
  let isValid = true

  if (!formData.oldPassword) {
    oldPasswordError.value = t('ME.SECURITY_MANAGEMENT.MESSAGES.ERROR.REQUIRED.PASSWORD')
    isValid = false
  }

  if (!formData.newPassword) {
    newPasswordError.value = t('ME.SECURITY_MANAGEMENT.MESSAGES.ERROR.REQUIRED.PASSWORD')
    isValid = false
  } else if (formData.newPassword.length < VALIDATION.PASSWORD.MIN_LENGTH) {
    newPasswordError.value = t('ME.SECURITY_MANAGEMENT.MESSAGES.ERROR.INVALID.PASSWORD')
    isValid = false
  }

  if (!formData.confirmPassword) {
    confirmPasswordError.value = t('ME.SECURITY_MANAGEMENT.MESSAGES.ERROR.REQUIRED.PASSWORD')
    isValid = false
  } else if (formData.confirmPassword !== formData.newPassword) {
    confirmPasswordError.value = t('ME.SECURITY_MANAGEMENT.MESSAGES.ERROR.PASSWORD_MISMATCH')
    isValid = false
  }

  return isValid
}

// 重置表单
const resetForm = () => {
  formData.oldPassword = ''
  formData.newPassword = ''
  formData.confirmPassword = ''
  oldPasswordError.value = ''
  newPasswordError.value = ''
  confirmPasswordError.value = ''
}

// 保存修改
const handleSave = async () => {
  if (!validateForm()) return
  if (saveLoading.value) return

  try {
    saveLoading.value = true
    await updatePasswordApi({
      oldPassword: formData.oldPassword,
      newPassword: formData.newPassword
    })
    showToast(t('ME.SECURITY_MANAGEMENT.MESSAGES.SUCCESS.PASSWORD_CHANGED'))
    resetForm()
    router.back()
  } catch (error) {
    showToast(error.message || t('ME.SECURITY_MANAGEMENT.MESSAGES.ERROR.PASSWORD_CHANGE_FAILED'))
  } finally {
    saveLoading.value = false
  }
}
</script>

<style lang="scss" scoped>
.security-management {
  height: 100%;

  .sub-page-layout {
    display: flex;
    flex-direction: column;
    height: 100%;

    :deep(.security-management-content-container) {
      height: calc(100% - 104px);
      margin: 10px 20px 0;
      padding: 20px 10px;
      border-radius: 12px;
      background: $bg-dark-4;

      // background: url('@images/pic_bg_personal-center.png') 100% no-repeat;
      // background-size: 100% 100%;

      .form-wrapper {
        .input-wrapper {
          margin-bottom: 12px;

          .van-field {
            height: 40px;
            padding: 8px 16px;
            background: rgb(255 255 255 / 10%);
            border-radius: 8px;

            .required {
              color: $primary-color;
              margin-right: 4px;
            }

            .van-field__label {
              width: auto;
              margin-right: 10px;
              color: $text-white-0;
              font-size: 14px;
            }

            .van-field__value {
              flex: 1;

              .van-field__body {
                height: 100%;

                .van-field__control {
                  height: 100%;
                  color: $text-white-0;
                  font-family: $font-family-bold;
                  font-size: 14px;
                  text-align: right;

                  &::placeholder {
                    color: $text-gray-2;
                    font-family: $font-family-normal;
                    text-align: right;
                  }
                }
              }

              .van-field__error-message {
                position: absolute;
                bottom: -22px;
                left: 10px;
                color: $error-color;
                font-size: 12px;
                white-space: nowrap;
              }
            }
          }
        }
      }
    }

    .save-btn {
      width: calc(100% - 40px);
      height: 44px;
      margin: 25px 20px;
      background: $primary-color;
      color: $text-white-0;
      font-size: 18px;
      border: none;
      border-radius: 8px;
    }
  }
}
</style>
