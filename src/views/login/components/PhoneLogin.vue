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
        :placeholder="TEXTS.PLACEHOLDERS.PHONE"
        left-icon="phone-o"
        :error="!!phoneError"
        :error-message="phoneError"
        @focus="phoneError = ''"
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

    <van-popup v-model:show="showAreaPicker" round position="bottom" :style="{ maxHeight: '50%' }">
      <van-picker
        :columns="areaColumns"
        @confirm="onAreaConfirm"
        @cancel="onCancelArea"
        :title="TEXTS.PICKERS.AREA_CODE"
        :confirm-button-text="TEXTS.BUTTONS.CONFIRM"
        :cancel-button-text="TEXTS.BUTTONS.CANCEL"
        show-toolbar
      />
    </van-popup>
  </div>
</template>

<script setup>
import { ref, reactive, watch, onMounted } from 'vue'
import { showToast } from 'vant'
import { MESSAGES } from '@constants/messages'
import { TEXTS } from '@constants/texts'
import { VALIDATION, REGEX } from '@constants/validation'
import { useCountryListStore } from '@/stores/country-list'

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
  area: '+86',
  areaCode: '+86',
  phone: '',
  password: ''
})

const countryListStore = useCountryListStore()

const validateForm = () => {
  let isValid = true

  if (!formData.phone) {
    phoneError.value = MESSAGES.ERROR.REQUIRED.PHONE
    isValid = false
  } else if (!REGEX.PHONE.test(formData.phone)) {
    phoneError.value = MESSAGES.ERROR.INVALID.PHONE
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
  const selectedArea = value?.selectedOptions[0]
  console.log('selectedArea:onAreaConfirm ', selectedArea)
  if (selectedArea) {
    formData.area = selectedArea.text
    formData.areaCode = value.value
  }
  showAreaPicker.value = false
}

const onCancelArea = () => {
  showAreaPicker.value = false
}

// 监听表单数据变化，更新 canLogin
watch(
  formData,
  () => {
    const isValid =
      formData.phone &&
      formData.password &&
      REGEX.PHONE.test(formData.phone) &&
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
      formData.phone &&
      formData.password &&
      REGEX.PHONE.test(formData.phone) &&
      formData.password.length >= VALIDATION.PASSWORD.MIN_LENGTH
    )
  }
})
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
}

:deep(.van-popup) {
  background-color: #1c1c1e;

  .van-picker {
    background-color: #1c1c1e;
    color: #fff;

    .van-picker__toolbar {
      background-color: #1c1c1e;
      border-bottom: 1px solid rgb(255 255 255 / 10%);

      .van-picker__title {
        color: #fff;
      }

      .van-picker__cancel,
      .van-picker__confirm {
        color: #f15b44;
        font-family: AppleSDGothicNeo-SemiBold;
      }
    }

    .van-picker__columns {
      .van-picker-column__item {
        color: #fff;

        &--selected {
          color: #f15b44;
          font-family: AppleSDGothicNeo-SemiBold;
        }
      }
    }
  }
}
</style>
