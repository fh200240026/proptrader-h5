<template>
  <div class="forgot-password-page">
    <BackButton />
    <Logo />

    <div class="form-container">
      <p class="form-tip">{{ TEXTS.TIPS.FORGOT_PASSWORD }}</p>

      <div class="input-wrapper">
        <van-field
          v-model="formData.email"
          :placeholder="TEXTS.PLACEHOLDERS.EMAIL"
          left-icon="envelop-o"
          :error="!!emailError"
          :error-message="emailError"
          @focus="emailError = ''"
        />
      </div>

      <div class="input-wrapper verification-wrapper">
        <div class="verification-container">
          <van-field
            v-model="formData.verificationCode"
            :placeholder="TEXTS.PLACEHOLDERS.VERIFICATION_CODE"
            class="code-input"
            :disabled="!formData.email || isVerifying"
            :error="!!codeError"
            :error-message="codeError"
            @focus="codeError = ''"
          />
          <van-button
            size="small"
            type="primary"
            class="send-code-btn"
            :loading="sendingCode"
            :disabled="!formData.email || cooldown > 0"
            @click="handleSendCode"
          >
            {{ cooldown > 0 ? `${cooldown}s` : TEXTS.BUTTONS.SEND_CODE }}
          </van-button>
        </div>
      </div>

      <div class="input-wrapper">
        <van-field
          v-model="formData.password"
          :type="showPassword ? 'text' : 'password'"
          :placeholder="TEXTS.PLACEHOLDERS.NEW_PASSWORD"
          left-icon="lock"
          :right-icon="showPassword ? 'eye-o' : 'closed-eye'"
          :error="!!passwordError"
          :error-message="passwordError"
          @click-right-icon="showPassword = !showPassword"
          @focus="passwordError = ''"
        />
      </div>

      <van-button
        type="primary"
        block
        class="submit-button"
        :loading="submitting"
        :disabled="!canSubmit"
        @click="handleSubmit"
      >
        {{ TEXTS.BUTTONS.SUBMIT }}
      </van-button>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import { sendVerificationCodeApi } from '@server/api/send-verification-code'
import { forgetPasswordApi } from '@server/api/forget-password'
import { MESSAGES } from '@constants/messages'
import { TEXTS } from '@constants/texts'
import { ROUTES } from '@constants/routes'
import { REGEX, VALIDATION } from '@constants/validation'
import Logo from '@components/common/Logo.vue'
import BackButton from '@components/common/BackButton.vue'

const router = useRouter()
const showPassword = ref(false)
const cooldown = ref(0)
const sendingCode = ref(false)
const submitting = ref(false)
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
    sendingCode.value = true
    await sendVerificationCodeApi({
      email: formData.email,
      type: 1 // 1 表示忘记密码类型
    })
    showToast(MESSAGES.SUCCESS.SEND_CODE)
    startCooldown()
  } catch (error) {
    showToast(error.message || MESSAGES.ERROR.SEND_CODE)
  } finally {
    sendingCode.value = false
  }
}

// 倒计时
const startCooldown = () => {
  cooldown.value = 60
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

  return isValid
}

// 提交表单
const handleSubmit = async () => {
  if (!validateForm()) {
    return
  }

  if (submitting.value) return // 防止重复提交

  try {
    submitting.value = true
    // 重置密码
    const response = await forgetPasswordApi({
      email: formData.email,
      otp: formData.verificationCode,
      newPassword: formData.password
    })

    if (response.code === '0000') {
      showToast(MESSAGES.SUCCESS.RESET_PASSWORD)
      // 跳转到登录页面
      router.push({ name: ROUTES.LOGIN })
    } else {
      throw new Error(response.msg || MESSAGES.ERROR.RESET_PASSWORD)
    }
  } catch (error) {
    showToast(error.message || MESSAGES.ERROR.RESET_PASSWORD)
  } finally {
    submitting.value = false
  }
}
</script>

<style lang="scss" scoped>
.forgot-password-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #000 0%, #03242a 100%);
  color: $text-white;
  padding: 74px 16px 40px;

  .form-container {
    .form-tip {
      color: $text-white;
      margin-bottom: 24px;
      text-align: center;
    }

    .input-wrapper {
      margin-bottom: 24px;

      :deep(.van-field) {
        background-color: $bg-dark;
        border-radius: 15px;
        padding: 0 10px;
        height: 44px;

        &::after {
          display: none;
        }

        .van-field__left-icon {
          color: $text-gray;
          font-size: 20px;
          height: 44px;
          line-height: 44px;
        }

        .van-field__right-icon {
          color: $text-gray;
          font-size: 16px;
          height: 44px;
          line-height: 44px;
        }

        .van-field__body {
          height: 100%;
        }

        .van-field__control {
          color: $text-white;
          font-size: 14px;
          line-height: 44px;
          height: 44px;
          background: transparent;

          &::placeholder {
            color: $text-gray;
          }

          &:not(:placeholder-shown) {
            font-family: Arial-BoldMT;
          }

          &:-webkit-autofill,
          &:-webkit-autofill:hover,
          &:-webkit-autofill:focus,
          &:-webkit-autofill:active {
            -webkit-text-fill-color: $text-white !important;
            box-shadow: 0 0 0 30px $bg-dark inset !important;
            transition: background-color 5000s ease-in-out 0s;
            caret-color: $text-white;
          }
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
        }
      }
    }

    .submit-button {
      margin-top: 44px;
    }
  }
}
</style>
