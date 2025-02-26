<template>
  <div class="phone-login">
    <div class="phone-input-group">
      <van-field
        v-model="formData.area"
        readonly
        class="area-field"
        right-icon="arrow"
        @click="showAreaPicker = true"
      />
      <van-field
        v-model="formData.phone"
        class="phone-field"
        clearable
        :placeholder="t('PLACEHOLDERS.PHONE')"
        left-icon="phone-o"
        :error="!!phoneError"
        :error-message="phoneError"
        @focus="phoneError = ''"
        @blur="handleValidate"
      >
        <template #left-icon>
          <img :src="phoneIcon" class="field-icon" />
        </template>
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
        @blur="handleValidate"
      >
        <template #left-icon>
          <img :src="passwordIcon" class="field-icon" />
        </template>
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

    <SinglePicker
      v-model="showAreaPicker"
      :columns="areaColumns"
      :title="t('TITLES.AREA_CODE')"
      @confirm="onAreaConfirm"
    />
  </div>
</template>

<script setup>
import { ref, reactive, watch, onMounted, onUnmounted } from 'vue'
import { showToast } from 'vant'
import SinglePicker from '@/components/common/SinglePicker.vue'
import { MESSAGES } from '@constants/messages'
import { VALIDATION, REGEX } from '@constants/validation'
import { useCountryListStore } from '@/stores/country-list'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

// 图标资源
const showIcon = new URL('@images/icon_display@2x.png', import.meta.url).href
const hideIcon = new URL('@images/icon_hide@2x.png', import.meta.url).href
const phoneIcon = new URL('@images/icon_phone number@2x.png', import.meta.url).href
const passwordIcon = new URL('@images/icon_password@2x.png', import.meta.url).href

const props = defineProps({
  loading: Boolean
})

const emit = defineEmits(['update:loading', 'update:canLogin', 'login'])

const showPassword = ref(false)
const showAreaPicker = ref(false)
const phoneError = ref('')
const passwordError = ref('')

const areaColumns = ref([])

const formData = reactive({
  area: '',
  areaCode: '',
  phone: '',
  password: ''
})

const countryListStore = useCountryListStore()

const validateForm = () => {
  let isValid = true

  // if (!formData.phone) {
  //   phoneError.value = MESSAGES.ERROR.REQUIRED.PHONE
  //   isValid = false
  // } else if (!REGEX.PHONE.test(formData.phone)) {
  //   phoneError.value = MESSAGES.ERROR.INVALID.PHONE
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

  // 验证手机号码合法性
  // if (formData.phone) {
  //   if (!REGEX.PHONE.test(formData.phone)) {
  //     phoneError.value = MESSAGES.ERROR.INVALID.PHONE
  //   } else {
  //     phoneError.value = ''
  //   }
  // }

  // 判断是否可以登录
  const isValid = formData.phone && formData.password
  // REGEX.PHONE.test(formData.phone) &&
  // formData.password.length >= VALIDATION.PASSWORD.MIN_LENGTH

  emit('update:canLogin', isValid)
}

const handleAutoFill = () => {
  setTimeout(validateAndUpdateStatus, 100)
}

const fetchAreaCodes = async () => {
  try {
    const options = await countryListStore.fetchCountryListOptions()
    areaColumns.value = options.map(item => ({
      text: item.dialCode,
      value: item.dialCode,
      countryName: item.text
    }))

    if (areaColumns.value.length > 0) {
      formData.area = areaColumns.value[0].text
      formData.areaCode = areaColumns.value[0].value
    }
  } catch (error) {
    showToast(MESSAGES.ERROR.FETCH_COUNTRIES)
  }
}

onMounted(() => {
  fetchAreaCodes()

  const phoneInput = document.querySelector('.phone-field input')
  const passwordInput = document.querySelector('input[type="password"]')

  if (phoneInput) {
    phoneInput.addEventListener('animationstart', handleAutoFill)
  }
  if (passwordInput) {
    passwordInput.addEventListener('animationstart', handleAutoFill)
  }
})

onUnmounted(() => {
  const phoneInput = document.querySelector('.phone-field input')
  const passwordInput = document.querySelector('input[type="password"]')

  if (phoneInput) {
    phoneInput.removeEventListener('animationstart', handleAutoFill)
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
      phone: formData.phone,
      phoneCode: formData.areaCode,
      password: formData.password
    })
  } catch (error) {
    if (error.response?.status === 401) {
      phoneError.value = MESSAGES.ERROR.AUTH.PHONE
      passwordError.value = MESSAGES.ERROR.AUTH.PHONE
    } else {
      showToast(error.message || MESSAGES.ERROR.COMMON)
    }
  }
}

const onAreaConfirm = value => {
  const selectedArea = areaColumns.value.find(item => item.value === value)
  if (selectedArea) {
    formData.area = selectedArea.text
    formData.areaCode = selectedArea.value
  }
}

// 暴露登录方法给父组件
defineExpose({
  handleLogin,
  canSubmit: () => {
    return (
      formData.phone && formData.password
      // REGEX.PHONE.test(formData.phone) &&
      // formData.password.length >= VALIDATION.PASSWORD.MIN_LENGTH
    )
  }
})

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
</script>

<style lang="scss" scoped>
.password-input-wrapper {
  margin-top: 44px;
}

.phone-input-group {
  display: flex;
  gap: 12px;
  margin-bottom: 44px;

  .area-field {
    flex: none;
    width: 90px;
  }

  .phone-field {
    flex: 1;
  }
}

.input-wrapper,
.phone-input-group {
  :deep(.van-field) {
    height: 44px;
    padding: 0 10px;
    background-color: $field-bg-1;
    border-radius: 15px;

    &::after {
      display: none;
    }

    .van-field__left-icon {
      display: flex;
      align-items: center;
      height: 44px;
      color: $text-gray-1;
      font-size: 20px;
      line-height: 44px;
    }

    // .field-icon {
    //   width: 20px;
    //   height: 20px;
    // }

    .password-toggle {
      cursor: pointer;
    }

    .password-hide {
      width: 14px;
      height: 13px;
    }

    .password-display {
      width: 15px;
      height: 10px;
    }

    .van-field__right-icon {
      height: 44px;
      color: $text-gray-1;
      font-size: 16px;
      line-height: 44px;
    }

    .van-field__body {
      height: 100%;
    }

    .van-field__control {
      height: 44px;
      background: transparent;
      color: $text-white-0;
      font-size: 14px;
      line-height: 44px;

      &::placeholder {
        color: $text-gray-1;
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
        box-shadow: 0 0 0 30px $field-bg-2 inset !important;
        transition: background-color 5000s ease-in-out 0s;
        caret-color: $text-white-0;
      }
    }
  }
}

.phone-field {
  :deep(.van-field__left-icon) {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-right: 5px;

    img {
      width: 11px;
      height: 16px;
      margin-top: -2px;
    }
  }
}

.password-field {
  :deep(.van-field__left-icon) {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-right: 5px;

    img {
      width: 12px;
      height: 14px;
      margin-top: -2px;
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
    width: 14px;
    height: 13px;
  }

  :deep(.password-display) {
    width: 15px;
    height: 10px;
  }
}
</style>
