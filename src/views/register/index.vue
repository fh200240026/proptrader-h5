<template>
  <div class="register-page">
    <BackButton />
    <Logo />

    <div class="form-container">
      <div class="field-wrapper">
        <van-field
          v-model="formData.country"
          :placeholder="TEXTS.PLACEHOLDERS.COUNTRY"
          readonly
          @click="showCountryPicker = true"
        >
          <template #right-icon>
            <van-icon name="arrow-down" color="rgba(187, 187, 187, 1)" size="16" />
          </template>
        </van-field>
      </div>

      <van-field
        v-model="formData.email"
        :placeholder="TEXTS.PLACEHOLDERS.EMAIL"
        clearable
        :disabled="isVerifying"
      />

      <div class="send-code-wrapper">
        <van-field
          v-model="formData.verificationCode"
          :placeholder="TEXTS.PLACEHOLDERS.VERIFICATION_CODE"
          class="code-input"
          :disabled="!formData.email || isVerifying"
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

      <van-field
        v-model="formData.password"
        :type="showPassword ? 'text' : 'password'"
        :placeholder="TEXTS.PLACEHOLDERS.PASSWORD"
        :right-icon="showPassword ? 'eye-o' : 'closed-eye'"
        @click-right-icon="showPassword = !showPassword"
      />

      <van-field v-model="formData.referrer" :placeholder="TEXTS.PLACEHOLDERS.REFERRER" />

      <van-field v-model="formData.phone" :placeholder="TEXTS.PLACEHOLDERS.PHONE" />

      <div class="consent-section">
        <van-checkbox
          v-model="formData.consent"
          icon-size="18"
          :icon="checked => (checked ? 'success' : '')"
        >
          <span class="consent-text">
            {{ TEXTS.CONSENT.TEXT }}
            <a href="#" class="privacy-link">{{ TEXTS.LINKS.PRIVACY_POLICY }}</a>
          </span>
        </van-checkbox>
      </div>

      <van-button
        type="primary"
        block
        class="register-button"
        :loading="registering"
        :disabled="!canRegister"
        @click="handleRegister"
      >
        {{ TEXTS.BUTTONS.REGISTER_ACCOUNT }}
      </van-button>
    </div>

    <!-- 国家选择器弹窗 -->
    <van-popup
      v-model:show="showCountryPicker"
      round
      position="bottom"
      :style="{ maxHeight: '50%' }"
    >
      <van-picker
        :columns="countries"
        @confirm="onConfirmCountry"
        @cancel="onCancelCountry"
        :title="TEXTS.PICKERS.COUNTRY"
        :confirm-button-text="TEXTS.BUTTONS.CONFIRM"
        :cancel-button-text="TEXTS.BUTTONS.CANCEL"
        show-toolbar
      />
    </van-popup>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
// import { verifyCode } from '@mock/custom'
import { useCountryListStore } from '@/stores/country-list'
import { sendVerificationCodeApi } from '@api/send-verification-code'
import { MESSAGES } from '@constants/messages'
import { TEXTS } from '@constants/texts'
import { ROUTES } from '@constants/routes'
import Logo from '@components/common/Logo.vue'
import BackButton from '@components/common/BackButton.vue'
import { registerApi } from '@server/api/register'

const router = useRouter()
const showPassword = ref(false)
const showCountryPicker = ref(false)
const countries = ref([])
const cooldown = ref(0)
const sendingCode = ref(false)
const registering = ref(false)
const isVerifying = ref(false)

// 表单数据
const formData = reactive({
  country: '',
  countryId: '',
  email: '',
  verificationCode: '',
  password: '',
  referrer: '',
  phone: '',
  consent: false
})

// 计算属性：是否可以注册
const canRegister = computed(() => {
  return (
    formData.countryId &&
    formData.email &&
    formData.verificationCode &&
    formData.password &&
    formData.phone &&
    formData.consent
  )
})

// 获取国家列表
const countryListStore = useCountryListStore()

const fetchCountries = async () => {
  try {
    countries.value = await countryListStore.fetchCountryListOptions()
  } catch (error) {
    showToast(MESSAGES.ERROR.FETCH_COUNTRIES)
  }
}

// 倒计时函数
const startCooldown = () => {
  cooldown.value = 60
  const timer = setInterval(() => {
    cooldown.value--
    if (cooldown.value <= 0) {
      clearInterval(timer)
    }
  }, 1000)
}

// 发送验证码
const handleSendCode = async () => {
  if (!formData.email) {
    showToast(MESSAGES.ERROR.REQUIRED.EMAIL)
    return
  }

  try {
    sendingCode.value = true
    await sendVerificationCodeApi({
      email: formData.email,
      type: 0
    })
    showToast(MESSAGES.SUCCESS.SEND_CODE)
    startCooldown()
  } catch (error) {
    showToast(error.message || MESSAGES.ERROR.SEND_CODE)
  } finally {
    sendingCode.value = false
  }
}

// 验证验证码
const verifyVerificationCode = async () => {
  if (!formData.verificationCode) {
    throw new Error(MESSAGES.ERROR.REQUIRED.VERIFICATION_CODE)
  }

  isVerifying.value = true
  try {
    const response = await verifyCode(formData.email, formData.verificationCode)
    if (response.code !== 200) {
      throw new Error(response.message)
    }
  } finally {
    isVerifying.value = false
  }
}

// 注册
const handleRegister = async () => {
  if (!canRegister.value) {
    return
  }

  try {
    registering.value = true
    // 先验证验证码
    // await verifyVerificationCode()

    // 构造注册参数
    const registerParams = {
      countryId: formData.countryId, // 这里可能需要从国家选择器中获取实际的countryId
      email: formData.email,
      otp: formData.verificationCode,
      password: formData.password,
      phone: formData.phone,
      invitationCode: formData.referrer // 使用referrer作为邀请码
    }

    // 调用注册接口
    const response = await registerApi(registerParams)

    if (response.code === '0000') {
      showToast(MESSAGES.SUCCESS.REGISTER)
      // 注册成功后跳转到登录页面
      router.push({ name: ROUTES.LOGIN })
    } else {
      throw new Error(response.msg || MESSAGES.ERROR.REGISTER)
    }
  } catch (error) {
    showToast(error.message || MESSAGES.ERROR.REGISTER)
  } finally {
    registering.value = false
  }
}

const onConfirmCountry = (value, index) => {
  const selectedCountry = value?.selectedOptions[0]
  console.log('selectedCountry:onConfirmCountry ', selectedCountry)
  if (selectedCountry) {
    formData.country = selectedCountry.text
    formData.countryId = selectedCountry.value
  }
  showCountryPicker.value = false
}

const onCancelCountry = () => {
  showCountryPicker.value = false
}

// 组件挂载时获取国家列表
onMounted(() => {
  fetchCountries()
})
</script>

<style lang="scss" scoped>
.register-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #000 0%, #03242a 100%);
  color: $text-white;
  padding: 74px 16px 40px;

  .form-container {
    margin-top: 37px;

    .field-wrapper,
    .send-code-wrapper {
      margin-bottom: 16px;

      &:last-child {
        margin-bottom: 0;
      }
    }

    :deep(.van-field) {
      background-color: rgb(51 63 65 / 100%);
      border-radius: 15px;
      padding: 0 10px;
      height: 44px;
      margin-bottom: 16px;

      &:last-child {
        margin-bottom: 0;
      }

      &::after {
        display: none;
      }

      .van-field__label {
        display: none;
      }

      .van-cell__value {
        flex: 1;
      }

      .van-field__body {
        height: 100%;
      }

      .van-field__control {
        color: rgb(255 246 246 / 100%);
        font-size: 14px;
        line-height: 44px;
        height: 44px;
        background: transparent;

        &::placeholder {
          color: rgb(187 187 187 / 100%);
        }

        &:not(:placeholder-shown) {
          font-family: Arial-BoldMT;
        }

        /* 覆盖 Chrome 浏览器自动填充样式 */
        &:-webkit-autofill,
        &:-webkit-autofill:hover,
        &:-webkit-autofill:focus,
        &:-webkit-autofill:active {
          -webkit-text-fill-color: rgb(255 246 246 / 100%) !important;
          box-shadow: 0 0 0 30px rgb(51 63 65) inset !important;
          transition: background-color 5000s ease-in-out 0s;
          caret-color: rgb(255 246 246 / 100%);
        }
      }

      /* 覆盖 Firefox 浏览器自动填充样式 */
      input:-internal-autofill-selected {
        background-color: rgb(51 63 65) !important;
        color: rgb(255 246 246 / 100%) !important;
      }

      .van-field__right-icon {
        color: rgb(187 187 187 / 100%);
        font-size: 16px;
        height: 44px;
        line-height: 44px;
      }
    }

    .send-code-wrapper {
      display: flex;
      gap: 10px;
      align-items: center;

      .code-input {
        flex: 1;
        margin-bottom: 0;
      }

      .send-code-btn {
        height: 44px;
        background: #f15b44;
        border: none;
        border-radius: 15px;
        padding: 0 10px;
        font-size: 12px;
        font-family: AppleSDGothicNeo-SemiBold;
        line-height: 44px;
        white-space: nowrap;
        min-width: 90px;

        &:active {
          opacity: 0.9;
        }
      }
    }
  }

  .consent-section {
    margin: 25px 0 40px;
    padding: 0 9px;

    :deep(.van-checkbox) {
      align-items: center;

      .van-checkbox__label {
        color: #fff;
        font-size: 14px;
        line-height: 22px;
        margin-left: 10px;
      }

      .van-checkbox__icon {
        background-color: transparent;
        border: 1px solid rgb(187 187 187 / 100%);
        border-radius: 6px;
        width: 18px;
        height: 18px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s;
        position: relative;

        &--checked {
          background-color: #f15b44;
          border-color: #f15b44;

          .van-badge__wrapper {
            width: 100% !important;
            height: 100% !important;
          }

          .van-icon {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            border: 2px solid #fff;
            border-top: none;
            border-right: none;
            width: 9px;
            height: 5px;
            margin: 0;
          }
        }

        .van-icon {
          background: none;
          border: none;
        }
      }
    }

    .consent-text {
      display: inline-block;
      margin-top: -2px;
      font-family: ArialMT;
    }
  }

  .privacy-link {
    color: #f15b44;
    text-decoration: none;
  }

  :deep(.register-button) {
    width: calc(100% - 20px);
    height: 44px;
    margin: 0 11px 0 9px;
    background-color: #f15b44;
    border: none;
    border-radius: 22px;
    color: #fff;
    font-size: 18px;
    font-family: AppleSDGothicNeo-SemiBold;
    line-height: 21px;

    &:disabled {
      cursor: not-allowed;
    }

    &:active:not(:disabled) {
      opacity: 0.9;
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
}
</style>
