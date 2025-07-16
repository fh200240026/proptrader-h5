<template>
  <div class="email-login">
    <div class="input-wrapper">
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
    </div>

    <div class="input-wrapper password-input-wrapper">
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
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, watch, onMounted, onUnmounted } from 'vue'
import { showToast } from 'vant'
import { useI18n } from 'vue-i18n'
import { PROP_USER_ACOUNT } from '@constants/enums'
import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'
import { saveProBurialPointLogApi } from '@/server/api/save-pro-burial-point-log'

const { t } = useI18n()

// 图标资源
const showIcon = new URL('@images/icon_display@2x.png', import.meta.url).href
const hideIcon = new URL('@images/icon_hide@2x.png', import.meta.url).href

const props = defineProps({
  loading: Boolean
})

const emit = defineEmits(['update:loading', 'update:canLogin', 'login'])

const showPassword = ref(false)
const emailError = ref('')
const passwordError = ref('')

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
  if (!validateForm()) {
    return
  }

  try {
    emit('login', {
      email: formData.email,
      password: formData.password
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

// 暴露登录方法给父组件
defineExpose({
  handleLogin,
  canSubmit: () => {
    return (
      formData.email && formData.password
      // REGEX.EMAIL.test(formData.email) &&
      // formData.password.length >= VALIDATION.PASSWORD.MIN_LENGTH
    )
  }
})
</script>

<style lang="scss" scoped>
.password-input-wrapper {
  margin-top: 0.16rem;
}

.input-wrapper {
  :deep(.van-field) {
    height: 0.5rem;
    padding: 0 0.16rem;
    background-color: #1a1a1a;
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
        color: #8297c0;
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
        box-shadow: 0 0 0 0.3rem #1a1a1a inset !important;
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
</style>
