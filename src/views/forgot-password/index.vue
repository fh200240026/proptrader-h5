<template>
  <div class="forgot-password-page">
    <BackButton />

    <div class="form-container">
      <Logo />
      <p class="form-tip">{{ t('TIPS.FORGOT_PASSWORD') }}</p>

      <div class="input-wrapper">
        <van-field
          v-model="formData.email"
          :placeholder="t('PLACEHOLDERS.EMAIL')"
          clearable
          :error="!!emailError"
          :error-message="emailError"
          @focus="emailError = ''"
        />
      </div>

      <div class="input-wrapper verification-wrapper">
        <div class="verification-container">
          <van-field
            v-model="formData.verificationCode"
            :placeholder="t('PLACEHOLDERS.VERIFICATION_CODE')"
            class="code-input"
            clearable
            :disabled="!formData.email || isVerifying"
            :error="!!codeError"
            :error-message="codeError"
            @focus="codeError = ''"
          />
          <van-button
            size="small"
            type="primary"
            class="send-code-btn"
            :loading="sendCodeLoading"
            :disabled="!formData.email || cooldown > 0 || sendCodeLoading"
            @click="handleSendCode"
          >
            {{ cooldown > 0 ? `${cooldown}s` : t('BUTTONS.SEND_CODE') }}
          </van-button>
        </div>
      </div>

      <div class="input-wrapper">
        <van-field
          v-model="formData.password"
          :type="showPassword ? 'text' : 'password'"
          :placeholder="t('PLACEHOLDERS.NEW_PASSWORD')"
          class="password-field"
          clearable
          :right-icon="showPassword ? 'eye-o' : 'closed-eye'"
          :error="!!passwordError"
          :error-message="passwordError"
          @click-right-icon="showPassword = !showPassword"
          @focus="passwordError = ''"
          autocomplete="new-password"
        />
      </div>

      <van-button
        block
        type="primary"
        class="submit-button"
        :loading="resetPasswordLoading"
        :disabled="!canSubmit || resetPasswordLoading"
        @click="handleSubmit"
      >
        {{ t('BUTTONS.SUBMIT') }}
      </van-button>
    </div>
    <!-- <div class="bottom-container"></div> -->
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import { sendVerificationCodeApi } from '@server/api/send-verification-code'
import { forgetPasswordApi } from '@server/api/forget-password'
import { MESSAGES } from '@constants/messages'
import { ROUTES } from '@constants/routes'
import { REGEX, VALIDATION } from '@constants/validation'
import Logo from '@components/common/Logo.vue'
import BackButton from '@components/common/BackButton.vue'

const { t } = useI18n()
const router = useRouter()
const showPassword = ref(false)
const cooldown = ref(0)
const sendCodeLoading = ref(false)
const resetPasswordLoading = ref(false)
const isVerifying = ref(false)
const emailError = ref('')
const codeError = ref('')
const passwordError = ref('')

const formData = reactive({
  email: '',
  verificationCode: '',
  password: ''
})

const canSubmit = computed(() => {
  return formData.email && formData.verificationCode && formData.password
})

// 发送验证码
const handleSendCode = async () => {
  if (!formData.email) {
    emailError.value = MESSAGES.ERROR.REQUIRED.EMAIL
    return
  }

  if (!REGEX.EMAIL.test(formData.email)) {
    emailError.value = MESSAGES.ERROR.INVALID.EMAIL
    return
  }

  try {
    sendCodeLoading.value = true
    await sendVerificationCodeApi({
      email: formData.email,
      type: 1, // 1 表示忘记密码类型
      platformType: 1
    })
    showToast(MESSAGES.SUCCESS.SEND_CODE)
    startCooldown()
  } catch (error) {
    showToast(error.message || t('ERRORS.VERIFICATION.SEND_FAILED'))
  } finally {
    sendCodeLoading.value = false
  }
}

// 倒计时
const startCooldown = () => {
  cooldown.value = 120
  const timer = setInterval(() => {
    cooldown.value--
    if (cooldown.value <= 0) {
      clearInterval(timer)
    }
  }, 1000)
}

// 验证表单
const validateForm = () => {
  let isValid = true

  if (!formData.email) {
    emailError.value = MESSAGES.ERROR.REQUIRED.EMAIL
    isValid = false
  } else if (!REGEX.EMAIL.test(formData.email)) {
    emailError.value = MESSAGES.ERROR.INVALID.EMAIL
    isValid = false
  }

  if (!formData.verificationCode) {
    codeError.value = MESSAGES.ERROR.REQUIRED.VERIFICATION_CODE
    isValid = false
  }

  if (!formData.password) {
    passwordError.value = MESSAGES.ERROR.REQUIRED.PASSWORD
    isValid = false
  } else if (formData.password.length < VALIDATION.PASSWORD.MIN_LENGTH) {
    passwordError.value = MESSAGES.ERROR.INVALID.PASSWORD
    isValid = false
  }

  // 判断是否含有emoji表情
  let iconRule =
    /[\uD83C|\uD83D|\uD83E][\uDC00-\uDFFF][\u200D|\uFE0F]|[\uD83C|\uD83D|\uD83E][\uDC00-\uDFFF]|[0-9|*|#]\uFE0F\u20E3|[0-9|#]\u20E3|[\u203C-\u3299]\uFE0F\u200D|[\u203C-\u3299]\uFE0F|[\u2122-\u2B55]|\u303D|[\A9|\AE]\u3030|\uA9|\uAE|\u3030/gi

  if (formData.password && iconRule.test(formData.password)) {
    passwordError.value = 'Password cannot contain emoji'
    isValid = false
  }

  return isValid
}

// 提交表单
const handleSubmit = async () => {
  if (!validateForm()) {
    return
  }

  if (resetPasswordLoading.value) return // 防止重复提交

  try {
    resetPasswordLoading.value = true
    // 重置密码
    await forgetPasswordApi({
      email: formData.email,
      otp: formData.verificationCode,
      newPassword: formData.password
    })
    showToast(MESSAGES.SUCCESS.RESET_PASSWORD)
    // 跳转到登录页面
    router.push({ name: ROUTES.LOGIN })
  } catch (error) {
    showToast(error.message || t('ERRORS.PASSWORD.RESET_FAILED'))
  } finally {
    resetPasswordLoading.value = false
  }
}
</script>

<style lang="scss" scoped>
.forgot-password-page {
  z-index: 0;
  min-height: 100%;
  padding: 44px 24px 0;
  background: #0d1b36;
  color: $text-white-0;
  padding-bottom: env(safe-area-inset-bottom);
  padding-bottom: constant(safe-area-inset-bottom);
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: none;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: url('@/assets/images/login/login-banner-background_mobile.webp');
    background-size: 100% auto;
    background-position: center;
    background-repeat: no-repeat;
  }

  .form-container {
    position: relative;
    z-index: 1;
    height: 100%;
    overflow: hidden auto;

    .form-tip {
      padding: 4px 0;
      color: $text-white-0;
      font-size: 16px;
      margin-bottom: 8px;
      line-height: 20px;
    }

    .input-wrapper {
      margin-bottom: 16px;

      :deep(.van-field) {
        height: 50px;
        padding: 0 10px;
        background-color: $field-bg-3;
        border-radius: 2px;

        &::after {
          display: none;
        }

        .van-field__left-icon {
          height: 50px;
          color: $text-gray-1;
          font-size: 20px;
          line-height: 50px;
        }

        .van-field__right-icon {
          height: 50px;
          color: $text-gray-1;
          font-size: 16px;
          line-height: 50px;
        }

        .van-field__body {
          height: 100%;
        }

        .van-field__control {
          height: 50px;
          background: transparent;
          color: $text-white-0;
          font-size: 14px;
          line-height: 50px;

          &::placeholder {
            color: rgb(255 255 255 / 50%);
          }

          &:not(:placeholder-shown) {
            font-family: $font-family-bold;
          }

          // &:-webkit-autofill,
          // &:-webkit-autofill:hover,
          // &:-webkit-autofill:focus,
          // &:-webkit-autofill:active {
          //   -webkit-text-fill-color: $text-white-0 !important;
          //   box-shadow: 0 0 0 30px $field-bg-1 inset !important;
          //   transition: background-color 5000s ease-in-out 0s;
          //   caret-color: $text-white-0;
          // }
        }
      }

      :deep(.van-field--error) {
        .van-field__control {
          color: $primary-color;
        }
      }
    }

    .verification-wrapper {
      .verification-container {
        display: flex;
        gap: 12px;
        align-items: center;

        .code-input {
          flex: 1;

          :deep(.van-field__control) {
            &::placeholder {
              color: rgb(255 255 255 / 50%);
            }

            &:disabled {
              -webkit-text-fill-color: rgb(255 255 255 / 50%) !important;
            }
          }
        }

        .send-code-btn {
          border-radius: 2px;
          padding: 0 20px;
        }
      }
    }

    .submit-button {
      margin: 40px 0;
      border-radius: 2px;

      &.van-button--disabled {
        background-color: $bg-dark-7;
        color: $text-white-0;
        opacity: 1;
      }
    }
  }

  .bottom-container {
    position: fixed;
    bottom: -76px;
    opacity: 0.3;
    left: 0;
    width: 100%;
    height: 422px;
    background-image: url('@/assets/images/login_bac.png');
    background-size: cover;
  }
}
</style>
