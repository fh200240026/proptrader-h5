<template>
  <div class="email-login">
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

    <div class="input-wrapper password-input-wrapper">
      <van-field
        v-model="formData.password"
        :type="showPassword ? 'text' : 'password'"
        :placeholder="TEXTS.PLACEHOLDERS.PASSWORD"
        left-icon="lock"
        :right-icon="showPassword ? 'eye-o' : 'closed-eye'"
        :error="!!passwordError"
        :error-message="passwordError"
        @click-right-icon="showPassword = !showPassword"
        @focus="passwordError = ''"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'
import { showToast } from 'vant'
import { MESSAGES } from '@constants/messages'
import { TEXTS } from '@constants/texts'
import { REGEX, VALIDATION } from '@constants/validation'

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

  if (!formData.email) {
    emailError.value = MESSAGES.ERROR.REQUIRED.EMAIL
    isValid = false
  } else if (!REGEX.EMAIL.test(formData.email)) {
    emailError.value = MESSAGES.ERROR.INVALID.EMAIL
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
      emailError.value = MESSAGES.ERROR.AUTH.EMAIL
      passwordError.value = MESSAGES.ERROR.AUTH.EMAIL
    } else {
      showToast(error.message || MESSAGES.ERROR.COMMON)
    }
  }
}

// 监听表单数据变化，更新 canLogin
watch(
  formData,
  () => {
    const isValid =
      formData.email &&
      formData.password &&
      REGEX.EMAIL.test(formData.email) &&
      formData.password.length >= VALIDATION.PASSWORD.MIN_LENGTH
    emit('update:canLogin', isValid)
  },
  { deep: true }
)

// 暴露登录方法给父组件
defineExpose({
  handleLogin,
  canSubmit: () => {
    return (
      formData.email &&
      formData.password &&
      REGEX.EMAIL.test(formData.email) &&
      formData.password.length >= VALIDATION.PASSWORD.MIN_LENGTH
    )
  }
})
</script>

<style lang="scss" scoped>
.password-input-wrapper {
  margin-top: 44px;
}

.input-wrapper {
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

      /* 覆盖 Chrome 浏览器自动填充样式 */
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
</style>
