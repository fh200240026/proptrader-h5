<template>
  <TheHeader />
  <div class="forgot-container">
    <div class="login-banner"></div>
    <div class="login-form-wrapper">
      <div class="forgot-password-page">
        <div class="form-container">
          <div class="title-container">
            <h1 class="title">Forgot password</h1>
            <p class="subtitle">Enter your account email address to reset your password.</p>
          </div>

          <div class="input-wrapper">
            <van-field
              v-model="formData.email"
              :placeholder="'Email'"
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
                :placeholder="'Code'"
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
                {{ cooldown > 0 ? `${cooldown}s` : 'Send code' }}
              </van-button>
            </div>
          </div>

          <div class="input-wrapper">
            <van-field
              v-model="formData.password"
              :type="showPassword ? 'text' : 'password'"
              :placeholder="'password'"
              class="password-field"
              clearable
              :error="!!passwordError"
              :error-message="passwordError"
              @focus="passwordError = ''"
              autocomplete="new-password"
            >
              <template #right-icon>
                <img
                  class="password-toggle"
                  :src="showPassword ? showIcon : hideIcon"
                  @click="showPassword = !showPassword"
                />
              </template>
            </van-field>
          </div>

          <van-button
            block
            type="primary"
            class="submit-button"
            :loading="resetPasswordLoading"
            :disabled="!canSubmit || resetPasswordLoading"
            @click="handleSubmit"
          >
            Submit
          </van-button>
          <div class="action-links">
            <router-link :to="{ name: ROUTES.LOGIN }" class="link">Go Back</router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import TheHeader from '@/components/layout/TheHeader.vue'
import { ref, reactive, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import { sendVerificationCodeApi } from '@server/api/send-verification-code'
import { forgetPasswordApi } from '@server/api/forget-password'
import { MESSAGES } from '@constants/messages'
import { ROUTES } from '@constants/routes'
import { REGEX, VALIDATION } from '@constants/validation'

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

const showIcon = new URL('@images/icon_display@2x.png', import.meta.url).href
const hideIcon = new URL('@images/icon_hide@2x.png', import.meta.url).href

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
.forgot-container {
  display: flex;
  width: 100%;
  height: 100vh;
  box-sizing: border-box;
  background: #000;
  font-family: Poppins;
  line-height: normal;

  *:not(.van-icon, .van-icon *) {
    font-family: Poppins;
  }

  :deep(.van-field) {
    border-radius: 0 !important;
    border: 1px solid $primary-light-blue !important;
  }
}

.login-banner {
  width: 50%;
  height: 100%;
  background-image: url('@/assets/images/login/login-banner-background.webp');
  background-size: cover;
  background-position: center;
}

.login-form-wrapper {
  display: flex;
  justify-content: center;
  width: 50%;
  overflow-y: auto;
  padding: 0.88rem 0.24rem 0.24rem;
}

.forgot-password-page {
  width: 100%;
  margin: auto 0;
  padding: 0 0.24rem;
  color: $text-white-0;
  max-width: 5.3rem;
  padding-bottom: env(safe-area-inset-bottom);
  padding-bottom: constant(safe-area-inset-bottom);
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: none;

  .form-container {
    position: relative;
    z-index: 1;
    height: 100%;

    // overflow: hidden auto;

    .title-container {
      margin-bottom: 0.3rem;
      text-align: left;

      .title {
        color: #fff;
        font-size: 0.32rem;
        font-weight: bold;
        font-weight: 600;
        text-align: center;
        margin-bottom: 0.1rem;
        font-style: normal;
        line-height: normal;
      }

      .subtitle {
        color: $primary-light-blue;
        font-size: 0.14rem;
        font-weight: 400;
        text-align: center;
        font-style: normal;
        line-height: normal;
      }
    }

    .input-wrapper {
      margin-bottom: 0.16rem;

      :deep(.van-field) {
        height: 0.5rem;
        padding: 0 0.16rem;
        background-color: $primary-color-background;
        border: 0.01rem solid #333;
        border-radius: 0.06rem;

        &::after {
          display: none;
        }

        .van-field__right-icon {
          display: flex;
          align-items: center;
          height: 0.5rem;
          color: $text-gray-1;
          font-size: 0.16rem;
          line-height: 0.5rem;
        }

        .van-field__body {
          height: 100%;
        }

        .van-field__control {
          height: 0.46rem;
          background: transparent;
          color: $text-white-0;
          font-size: 0.14rem;
          line-height: 0.46rem;

          &::placeholder {
            // color: #888;
            color: $primary-light-blue;
            font-size: 0.14rem;
            font-weight: 400;
            font-style: normal;
            line-height: normal;
          }

          &:not(:placeholder-shown) {
            font-family: $font-family-bold;
          }

          &:-webkit-autofill,
          &:-webkit-autofill:hover,
          &:-webkit-autofill:focus,
          &:-webkit-autofill:active {
            -webkit-text-fill-color: $text-white-0 !important;
            box-shadow: 0 0 0 0.3rem $primary-color-background inset !important;
            transition: background-color 5000s ease-in-out 0s;
            caret-color: $text-white-0;
          }
        }

        .password-toggle {
          width: 0.15rem;
          height: 0.1rem;
          cursor: pointer;
        }
      }

      :deep(.van-field--error) {
        .van-field__control {
          color: $primary-color;
        }
      }
    }

    .action-links {
      margin-top: 0.2rem;
      text-align: center;

      .link {
        color: #3b76ec;
        font-size: 0.14rem;
        font-weight: 600;
        cursor: pointer;
        text-decoration: none;
        font-style: normal;
        line-height: normal;
      }
    }

    .verification-wrapper {
      .verification-container {
        display: flex;
        gap: 0.12rem;
        align-items: center;

        .code-input {
          flex: 1;

          :deep(.van-field__control) {
            &::placeholder {
              // color: #888;
              color: $primary-light-blue;
              font-size: 0.14rem;
              font-weight: 400;
              font-style: normal;
              line-height: normal;
            }

            &:disabled {
              -webkit-text-fill-color: #888 !important;
            }
          }
        }

        .send-code-btn {
          height: 0.5rem;
          min-width: 1.2rem;
          padding: 0 0.2rem;
          border-radius: 0.06rem;
          border: none;
          background: linear-gradient(90deg, #3a7ff6, #5a9cff);
        }
      }
    }

    .submit-button {
      width: 100%;
      height: 0.48rem;
      background: linear-gradient(90deg, #5890ff 0%, #05f 100%);
      color: #fff;
      font-size: 0.14rem;
      font-weight: 600;
      margin-top: 0.4rem;
      border: none;
      border-radius: 0.04rem;
      opacity: 1;
      line-height: normal;

      &.van-button--disabled {
        opacity: 0.5;
      }
    }
  }
}

@media (width <= 1024px) {
  .forgot-container {
    flex-direction: column;
    justify-content: center;
    overflow-y: auto;
  }

  .login-banner {
    display: none;
    width: 100%;
    padding: 0 0.2rem;
  }

  .login-form-wrapper {
    width: 100%;
  }
}
</style>
