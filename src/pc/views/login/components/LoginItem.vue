<template>
  <motion.div
    class="email-login"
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
      <h1 class="title">Welcome to V PROP TRADER</h1>
      <p class="subtitle">Sign in to V PROP TRADER</p>
    </motion.div>

    <motion.div
      class="input-wrapper item-input-wrapper"
      :initial="{ opacity: 0, x: -30 }"
      :animate="{ opacity: 1, x: 0 }"
      :transition="{ duration: 0.5, delay: 0.4 }"
    >
      <van-field
        v-model="formData.email"
        :placeholder="t('PLACEHOLDERS.LOGIN')"
        class="email-field"
        clearable
        :error="!!emailError"
        :error-message="emailError"
        @focus="emailError = ''"
        @blur="handleEmailBlur"
      >
      </van-field>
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
        :placeholder="t('PLACEHOLDERS.PASSWORD')"
        class="password-field"
        clearable
        :error="!!passwordError"
        :error-message="passwordError"
        @focus="passwordError = ''"
        @blur="handlePasswordBlur"
        autocomplete="current-password"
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
      class="action-links"
      :initial="{ opacity: 0, y: 20 }"
      :animate="{ opacity: 1, y: 0 }"
      :transition="{ duration: 0.5, delay: 0.8 }"
    >
      <van-checkbox
        v-model="isRemember"
        icon-size="13"
        :icon="checked => (checked ? 'success' : '')"
        ><span class="link" style="color: #fff">{{ t('BUTTONS.REMEMBER_ME') }}</span></van-checkbox
      >
      <span class="link" @click="handleForgotPassword">{{ t('LINKS.FORGOT_PASSWORD') }}</span>
    </motion.div>

    <motion.div
      :initial="{ opacity: 0, y: 20 }"
      :animate="{ opacity: 1, y: 0 }"
      :transition="{ duration: 0.5, delay: 1.0 }"
    >
      <van-button block type="primary" class="login-button" :loading="loading" @click="handleLogin">
        <div class="ellipse"></div>
        Sign in
      </van-button>
    </motion.div>

    <motion.div
      class="signup-link"
      :initial="{ opacity: 0, y: 20 }"
      :animate="{ opacity: 1, y: 0 }"
      :transition="{ duration: 0.5, delay: 1.2 }"
    >
      No account?
      <span class="link" @click="handleSwitchToRegister">Sign up</span>
    </motion.div>
  </motion.div>
</template>

<script setup>
import { ref, reactive, watch, onMounted, onUnmounted, computed } from 'vue'
import { showToast } from 'vant'
import { useI18n } from 'vue-i18n'
import { PROP_USER_ACOUNT } from '@constants/enums'
import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'
import { saveProBurialPointLogApi } from '@/server/api/save-pro-burial-point-log'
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
  'update:canLogin',
  'login',
  'switch-to-register',
  'switch-to-forgot-password'
])

const showPassword = ref(false)
const emailError = ref('')
const passwordError = ref('')
const isRemember = ref(!!localStorage.getItem(PROP_USER_ACOUNT))

// 计算是否可以提交
const canSubmit = computed(() => {
  return formData.email && formData.password
})

const formData = reactive({
  email: '',
  password: ''
})

const validateForm = () => {
  let isValid = true

  // if (!formData.email) {
  //   emailError.value = MESSAGES.ERROR.REQUIRED.EMAIL
  //   isValid = false
  // } else if (!REGEX.EMAIL.test(formData.email)) {
  //   emailError.value = MESSAGES.ERROR.INVALID.EMAIL
  //   isValid = false
  // }

  // if (!formData.password) {
  //   passwordError.value = MESSAGES.ERROR.REQUIRED.PASSWORD
  //   isValid = false
  // } else if (formData.password.length < VALIDATION.PASSWORD.MIN_LENGTH) {
  //   passwordError.value = MESSAGES.ERROR.INVALID.PASSWORD
  //   isValid = false
  // }

  return isValid
}

const validateAndUpdateStatus = () => {
  // 验证密码长度
  // if (formData.password) {
  //   if (formData.password.length < VALIDATION.PASSWORD.MIN_LENGTH) {
  //     passwordError.value = MESSAGES.ERROR.INVALID.PASSWORD
  //   } else {
  //     passwordError.value = ''
  //   }
  // }

  // 验证邮箱格式
  // if (formData.email) {
  //   if (!REGEX.EMAIL.test(formData.email)) {
  //     emailError.value = MESSAGES.ERROR.INVALID.EMAIL
  //   } else {
  //     emailError.value = ''
  //   }
  // }

  // 判断是否可以登录
  const isValid = formData.email && formData.password
  // REGEX.EMAIL.test(formData.email) &&
  // formData.password.length >= VALIDATION.PASSWORD.MIN_LENGTH

  emit('update:canLogin', isValid)
}

const handleAutoFill = () => {
  setTimeout(validateAndUpdateStatus, 100)
}

if (localStorage.getItem(PROP_USER_ACOUNT)) {
  try {
    const obj = JSON.parse(localStorage.getItem(PROP_USER_ACOUNT)) || {}
    formData.email = obj.email || ''
    formData.password = obj.password || ''
    validateAndUpdateStatus()
  } catch (e) {}
}

const handleEmailBlur = () => {
  handleValidate()
  if (formData.email) {
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.LOGIN_ACCOUNT_COMPLETE,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.LOGIN_ACCOUNT_COMPLETE]
      })
    )
  }
}

const handlePasswordBlur = () => {
  handleValidate()
  if (formData.password) {
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.LOGIN_PASSWORD_COMPLETE,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.LOGIN_PASSWORD_COMPLETE]
      })
    )
  }
}

watch(
  formData,
  () => {
    validateAndUpdateStatus()
  },
  { deep: true }
)

const handleValidate = () => {
  validateAndUpdateStatus()
}

onMounted(() => {
  const emailInput = document.querySelector('input[type="text"]')
  const passwordInput = document.querySelector('input[type="password"]')

  if (emailInput) {
    emailInput.addEventListener('animationstart', handleAutoFill)
  }
  if (passwordInput) {
    passwordInput.addEventListener('animationstart', handleAutoFill)
  }
})

onUnmounted(() => {
  const emailInput = document.querySelector('input[type="text"]')
  const passwordInput = document.querySelector('input[type="password"]')

  if (emailInput) {
    emailInput.removeEventListener('animationstart', handleAutoFill)
  }
  if (passwordInput) {
    passwordInput.removeEventListener('animationstart', handleAutoFill)
  }
})

const handleLogin = async () => {
  // 先进行表单验证
  if (!formData.email) {
    emailError.value = 'Please enter email address'
    return
  }

  if (!formData.password) {
    passwordError.value = 'Please enter password'
    return
  }

  try {
    // 登录按钮点击埋点
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.LOGIN_BUTTON,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.LOGIN_BUTTON]
      })
    )

    emit('login', {
      email: formData.email,
      password: formData.password,
      isRemember: isRemember.value
    })
  } catch (error) {
    if (error.response?.status === 401) {
      emailError.value = t('ERRORS.LOGIN.INVALID_CREDENTIALS')
      passwordError.value = t('ERRORS.LOGIN.INVALID_CREDENTIALS')
    } else {
      showToast(error.message || t('ERRORS.LOGIN.COMMON'))
    }
  }
}

// 切换到注册视图
const handleSwitchToRegister = () => {
  emit('switch-to-register')
}

// 切换到忘记密码视图
const handleForgotPassword = () => {
  emit('switch-to-forgot-password')
}

// 暴露登录方法给父组件
defineExpose({
  handleLogin,
  canSubmit: () => canSubmit.value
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
  :deep(.van-field) {
    height: 0.5rem;
    padding: 0 0.16rem;
    background-color: $primary-color-background;
    border-radius: 0.06rem;
    border: 0.01rem solid #333;

    &::after {
      display: none;
    }

    .van-field__left-icon {
      display: flex;
      align-items: center;
      height: 0.5rem;
      color: $text-gray-1;
      font-size: 0.2rem;
      line-height: 0.5rem;
    }

    // .field-icon {
    //   width: 20px;
    //   height: 20px;
    // }

    .van-field__right-icon {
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

.email-field {
  :deep(.van-field__left-icon) {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-right: 0.05rem;

    img {
      width: 0.15rem;
      height: 0.11rem;
    }
  }
}

.password-field {
  :deep(.van-field__left-icon) {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-right: 0.05rem;

    img {
      width: 0.12rem;
      height: 0.14rem;
      margin-top: -0.02rem;
    }
  }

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

.action-links {
  display: flex;
  justify-content: space-between;
  margin: 0.15rem 0 0.4rem;

  .link {
    color: #3b76ec;
    font-size: 0.14rem;
    text-decoration: none;
    font-style: normal;
    font-weight: 600;
    line-height: normal;
    cursor: pointer;
  }

  :deep(.van-checkbox) {
    align-items: center;

    .van-checkbox__label {
      color: #fff;
      font-size: 0.14rem;
      line-height: 0.22rem;
      margin-left: 0.08rem;
    }

    .van-checkbox__icon {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 0.14rem;
      height: 0.14rem;
      background-color: transparent;
      border: 0.01rem solid rgb(187 187 187 / 100%);
      border-radius: 0.03rem;
      transition: all 0.2s;

      &--checked {
        background-color: #007bff;
        border-color: #007bff;

        .van-badge__wrapper {
          width: 100% !important;
          height: 100% !important;
        }

        .van-icon {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border: 0.02rem solid #fff;
          border-top: none;
          border-right: none;
          width: 0.09rem;
          height: 0.05rem;
          margin: 0;
          color: $text-white-0;
        }
      }

      .van-icon {
        background: none;
        border: none;
      }
    }
  }
}

:deep(.login-button) {
  position: relative;
  height: 0.48rem;

  // background: linear-gradient(90deg, #5890ff 0%, #05f 100%);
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

  &:hover {
    opacity: 0.8;
  }
}

.signup-link {
  color: #fff;
  text-align: center;
  margin-top: 0.2rem;

  .link {
    color: #007bff;
    text-decoration: none;
    cursor: pointer;
  }
}
</style>
