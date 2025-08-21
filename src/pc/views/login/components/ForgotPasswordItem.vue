<template>
  <motion.div
    class="forgot-password-form"
    :initial="{ opacity: 0, y: 30 }"
    :animate="{ opacity: 1, y: 0 }"
    :transition="{ duration: 0.6, delay: 0.1 }"
  >
    <motion.div
      class="title-container"
      :initial="{ opacity: 0, y: 30 }"
      :animate="{ opacity: 1, y: 0 }"
      :transition="{ duration: 0.6, delay: 0.6 }"
    >
      <h1 class="title">Forgot password</h1>
      <p class="subtitle">Enter your account email address to reset your password.</p>
    </motion.div>

    <motion.div
      class="input-wrapper item-input-wrapper"
      :initial="{ opacity: 0, x: -30 }"
      :animate="{ opacity: 1, x: 0 }"
      :transition="{ duration: 0.5, delay: 0.4 }"
    >
      <van-field
        v-model="formData.email"
        :placeholder="'Email'"
        clearable
        :error="!!emailError"
        :error-message="emailError"
        @focus="emailError = ''"
      />
    </motion.div>

    <motion.div
      class="send-code-wrapper input-wrapper item-input-wrapper"
      :initial="{ opacity: 0, x: -30 }"
      :animate="{ opacity: 1, x: 0 }"
      :transition="{ duration: 0.5, delay: 0.5 }"
    >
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
    </motion.div>

    <motion.div
      class="input-wrapper item-input-wrapper"
      :initial="{ opacity: 0, x: -30 }"
      :animate="{ opacity: 1, x: 0 }"
      :transition="{ duration: 0.5, delay: 0.6 }"
    >
      <van-field
        v-model="formData.password"
        :type="showPassword ? 'text' : 'password'"
        :placeholder="'New password'"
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
            :class="{ 'password-hide': !showPassword, 'password-display': showPassword }"
            :src="showPassword ? showIcon : hideIcon"
            @click="showPassword = !showPassword"
          />
        </template>
      </van-field>
    </motion.div>

    <motion.div
      :initial="{ opacity: 0, y: 20 }"
      :animate="{ opacity: 1, y: 0 }"
      :transition="{ duration: 0.5, delay: 0.8 }"
    >
      <van-button
        block
        type="primary"
        class="submit-button"
        :loading="loading"
        @click="handleForgotPassword"
      >
        <div class="ellipse"></div>
        Submit
      </van-button>
    </motion.div>

    <motion.div
      class="action-links"
      :initial="{ opacity: 0, y: 20 }"
      :animate="{ opacity: 1, y: 0 }"
      :transition="{ duration: 0.5, delay: 1.0 }"
    >
      <span class="link" @click="handleSwitchToLogin">Go Back</span>
    </motion.div>
  </motion.div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { showToast } from 'vant'
import { sendVerificationCodeApi } from '@server/api/send-verification-code'
import { MESSAGES } from '@constants/messages'
import { REGEX, VALIDATION } from '@constants/validation'
import { motion } from 'motion-v'

const { t } = useI18n()

// 图标资源
const showIcon = new URL('@images/icon_display@2x.png', import.meta.url).href
const hideIcon = new URL('@images/icon_hide@2x.png', import.meta.url).href

const props = defineProps({
  loading: Boolean
})

const emit = defineEmits([
  'update:loading',
  'update:canSubmit',
  'forgot-password',
  'switch-to-login'
])

const showPassword = ref(false)
const cooldown = ref(0)
const sendCodeLoading = ref(false)
const isVerifying = ref(false)
const emailError = ref('')
const codeError = ref('')
const passwordError = ref('')

const formData = reactive({
  email: '',
  verificationCode: '',
  password: ''
})

// 计算是否可以提交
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

  return isValid
}

// 处理忘记密码提交
const handleForgotPassword = async () => {
  // 进行表单验证，显示具体错误信息
  if (!formData.email) {
    emailError.value = 'Please enter email address'
    return
  }

  if (!REGEX.EMAIL.test(formData.email)) {
    emailError.value = 'Please enter a valid email address'
    return
  }

  if (!formData.verificationCode) {
    codeError.value = 'Please enter verification code'
    return
  }

  if (!formData.password) {
    passwordError.value = 'Please enter new password'
    return
  }

  // 判断是否含有emoji表情
  let iconRule =
    /[\uD83C|\uD83D|\uD83E][\uDC00-\uDFFF][\u200D|\uFE0F]|[\uD83C|\uD83D|\uD83E][\uDC00-\uDFFF]|[0-9|*|#]\uFE0F\u20E3|[0-9|#]\u20E3|[\u203C-\u3299]\uFE0F\u200D|[\u203C-\u3299]\uFE0F|[\u2122-\u2B55]|\u303D|[\A9|\AE]\u3030|\uA9|\uAE|\u3030/gi

  if (formData.password && iconRule.test(formData.password)) {
    passwordError.value = 'Password cannot contain emoji'
    return
  }

  if (formData.password.length < VALIDATION.PASSWORD.MIN_LENGTH) {
    passwordError.value = `Password must be at least ${VALIDATION.PASSWORD.MIN_LENGTH} characters`
    return
  }

  try {
    emit('forgot-password', {
      email: formData.email,
      verificationCode: formData.verificationCode,
      password: formData.password
    })
  } catch (error) {
    showToast(error.message || t('ERRORS.PASSWORD.RESET_FAILED'))
  }
}

// 切换到登录视图
const handleSwitchToLogin = () => {
  emit('switch-to-login')
}

// 监听表单变化，更新提交状态
watch(
  formData,
  () => {
    emit('update:canSubmit', canSubmit.value)
  },
  { deep: true }
)

// 暴露方法给父组件
defineExpose({
  handleForgotPassword,
  canSubmit: () => {
    return canSubmit.value
  }
})
</script>

<style lang="scss" scoped>
.title-container {
  margin-bottom: 0.4rem;
  text-align: center;

  .title {
    color: #fff;
    font-size: 0.32rem;
    font-weight: 600;
    margin-bottom: 0.1rem;
    font-style: normal;
    line-height: normal;
  }

  .subtitle {
    color: $primary-light-blue;
    font-size: 0.14rem;
    font-weight: 400;
    font-style: normal;
    line-height: normal;
  }
}

.item-input-wrapper {
  margin-bottom: 0.16rem;

  &:has(.van-field--error) {
    margin-bottom: 0.4rem;
  }
}

.input-wrapper {
  margin-bottom: 0.16rem;

  :deep(.van-field) {
    height: 0.5rem;
    padding: 0 0.16rem;
    background-color: $primary-color-background;
    border-radius: 0.06rem;
    border: 0.01rem solid #333;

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
        color: $primary-light-blue;
        font-size: 0.14rem;
        font-weight: 400;
        font-style: normal;
        line-height: normal;
      }

      &:not(:placeholder-shown) {
        font-family: $font-family-bold;
      }

      /* 覆盖浏览器自动填充样式 */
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
  }

  :deep(.van-field--error) {
    .van-field__control {
      color: $error-color;
    }
  }
}

.password-field {
  :deep(.van-field__right-icon) {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  :deep(.password-toggle) {
    cursor: pointer;
  }

  :deep(.password-hide) {
    width: 0.14rem;
    height: 0.13rem;
  }

  :deep(.password-display) {
    width: 0.15rem;
    height: 0.1rem;
  }
}

.send-code-wrapper {
  display: flex;
  gap: 0.12rem;
  align-items: center;

  .code-input {
    flex: 1;

    :deep(.van-field__control) {
      &::placeholder {
        color: $primary-light-blue !important;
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
    padding: 0 0.2rem;

    // background: linear-gradient(90deg, #3a7ff6, #5a9cff);
    background: $primary-color;
    font-family: AppleSDGothicNeo-SemiBold;
    font-size: 0.15rem;
    border: none;
    border-radius: 0.06rem;
    line-height: 0.5rem;
    white-space: nowrap;
    min-width: 1.2rem;
  }
}

:deep(.submit-button) {
  position: relative;
  height: 0.48rem;
  background: linear-gradient(90deg, #5890ff 0%, #05f 100%);
  color: #fff;
  font-size: 0.14rem;
  font-weight: 600;
  border: none;
  border-radius: 0.04rem;
  opacity: 1;
  line-height: normal;
  overflow: hidden;

  .ellipse {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;

    &::before {
      content: '';
      position: absolute;
      top: -0.89rem;
      left: -1.33rem;
      width: 2.66rem;
      height: 1.89rem;
      background: #290bff;
      border-radius: 2.66rem;
      filter: blur(0.41rem);
      opacity: 1;
    }

    &::after {
      content: '';
      position: absolute;
      right: -0.94rem;
      bottom: -1.2rem;
      width: 2.13rem;
      height: 2.13rem;
      background: #85aeff;
      filter: blur(0.51rem);
      opacity: 1;
    }
  }
}

.action-links {
  text-align: center;
  margin-top: 0.2rem;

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
</style>
