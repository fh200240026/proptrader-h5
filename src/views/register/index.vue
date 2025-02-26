<template>
  <div class="register-page">
    <BackButton :goback="ROUTES.LOGIN" />

    <div class="form-container">
      <Logo />
      <div class="field-wrapper">
        <van-field
          v-model="formData.country"
          :placeholder="t('PLACEHOLDERS.COUNTRY')"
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
        :placeholder="t('PLACEHOLDERS.EMAIL')"
        clearable
        :disabled="isVerifying"
      />

      <div class="send-code-wrapper">
        <van-field
          v-model="formData.verificationCode"
          :placeholder="t('PLACEHOLDERS.VERIFICATION_CODE')"
          class="code-input"
          clearable
          :disabled="!formData.email || isVerifying"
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

      <van-field
        v-model="formData.password"
        :type="showPassword ? 'text' : 'password'"
        :placeholder="t('PLACEHOLDERS.PASSWORD')"
        class="password-field"
        clearable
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

      <van-field v-model="formData.referrer" :placeholder="t('PLACEHOLDERS.REFERRER')" clearable />

      <van-field v-model="formData.phone" :placeholder="t('PLACEHOLDERS.PHONE')" clearable />

      <div class="consent-section">
        <van-checkbox
          v-model="formData.consent"
          icon-size="18"
          :icon="checked => (checked ? 'success' : '')"
        >
          <span class="consent-text">
            {{ t('CONSENT.TEXT') }}
            <span class="privacy-link" @click="handlePrivacyPolicyClick">{{
              t('LINKS.PRIVACY_POLICY')
            }}</span>
          </span>
        </van-checkbox>
      </div>

      <van-button
        block
        type="primary"
        class="register-button"
        :loading="registerLoading"
        :disabled="!canRegister || registerLoading"
        @click="handleRegister"
      >
        {{ t('BUTTONS.REGISTER_ACCOUNT') }}
      </van-button>
    </div>

    <!-- 使用公共的国家选择器组件 -->
    <CountryPicker v-model="showCountryPicker" :columns="countries" @confirm="onConfirmCountry" />
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { showToast } from 'vant'
// import { verifyCode } from '@mock/custom'
import { useCountryListStore } from '@/stores/country-list'
import { sendVerificationCodeApi } from '@api/send-verification-code'
import { MESSAGES } from '@constants/messages'
import { ROUTES } from '@constants/routes'
import { REGEX, VALIDATION } from '@constants/validation'
import Logo from '@components/common/Logo.vue'
import BackButton from '@components/common/BackButton.vue'
import CountryPicker from '@/components/common/CountryPicker.vue'
import { registerApi } from '@server/api/register'
import { useI18n } from 'vue-i18n'

const router = useRouter()
const route = useRoute()
const { t } = useI18n()
const showPassword = ref(false)
const showCountryPicker = ref(false)
const countries = ref([])
const cooldown = ref(0)
const sendCodeLoading = ref(false)
const registerLoading = ref(false)
const isVerifying = ref(false)

// 密码显隐图标
const showIcon = new URL('@images/icon_display@2x.png', import.meta.url).href
const hideIcon = new URL('@images/icon_hide@2x.png', import.meta.url).href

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

  // 添加邮箱格式验证
  if (!REGEX.EMAIL.test(formData.email)) {
    showToast(MESSAGES.ERROR.INVALID.EMAIL)
    return
  }

  try {
    sendCodeLoading.value = true
    await sendVerificationCodeApi({
      email: formData.email,
      type: 0
    })
    showToast(MESSAGES.SUCCESS.SEND_CODE)
    startCooldown()
  } catch (error) {
    showToast(error.message || t('ERRORS.VERIFICATION.SEND_FAILED'))
  } finally {
    sendCodeLoading.value = false
  }
}

// 验证验证码
const verifyVerificationCode = async () => {
  if (!formData.verificationCode) {
    throw new Error(t('ERRORS.VERIFICATION.VERIFY_FAILED'))
  }

  isVerifying.value = true
  try {
    const response = await verifyCode(formData.email, formData.verificationCode)
    if (response.code !== 200) {
      throw new Error(response.message || t('ERRORS.VERIFICATION.VERIFY_FAILED'))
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

  // 添加表单验证
  if (!formData.email) {
    showToast(MESSAGES.ERROR.REQUIRED.EMAIL)
    return
  }
  if (!REGEX.EMAIL.test(formData.email)) {
    showToast(MESSAGES.ERROR.INVALID.EMAIL)
    return
  }
  if (!formData.verificationCode) {
    showToast(MESSAGES.ERROR.REQUIRED.VERIFICATION_CODE)
    return
  }
  if (!formData.password) {
    showToast(MESSAGES.ERROR.REQUIRED.PASSWORD)
    return
  }
  if (formData.password.length < VALIDATION.PASSWORD.MIN_LENGTH) {
    showToast(MESSAGES.ERROR.INVALID.PASSWORD)
    return
  }
  // 只在用户填写了手机号时才验证格式
  if (formData.phone && !REGEX.PHONE.test(formData.phone)) {
    showToast(MESSAGES.ERROR.INVALID.PHONE)
    return
  }
  if (!formData.consent) {
    showToast(MESSAGES.ERROR.REQUIRED.CONSENT)
    return
  }

  try {
    registerLoading.value = true
    // 先验证验证码
    // await verifyVerificationCode()

    const proChannelCode = route.query.channelCode || localStorage.getItem('uni-pro-channel-code')

    // 构造注册参数
    const registerParams = {
      countryId: formData.countryId,
      email: formData.email,
      otp: formData.verificationCode,
      password: formData.password,
      phone: formData.phone,
      invitationCode: formData.referrer,
      sourceType: 1
    }

    // 如果有渠道码则添加到参数中
    if (proChannelCode) {
      registerParams.proChannelCode = proChannelCode
    }

    // 调用注册接口
    await registerApi(registerParams)

    showToast(MESSAGES.SUCCESS.REGISTER)
    // 注册成功后跳转到登录页面
    router.push({ name: ROUTES.LOGIN })
    window.fbq && window.fbq('track', 'CompleteRegistration')
  } catch (error) {
    showToast(error.message || t('ERRORS.REGISTER.FAILED'))
  } finally {
    registerLoading.value = false
  }
}

// 国家选择器确认事件
const onConfirmCountry = (value, index) => {
  const selectedCountry = value?.selectedOptions[0]
  if (selectedCountry) {
    formData.country = selectedCountry.text
    formData.countryId = selectedCountry.value
  }
}

// 组件挂载时获取国家列表
onMounted(() => {
  fetchCountries()
})

const handlePrivacyPolicyClick = () => {
  router.push({
    name: ROUTES.PRIVACY_POLICY,
    query: { showBack: 'true' }
  })
}
</script>

<style lang="scss" scoped>
.register-page {
  height: 100%;
  padding: 74px 16px 0;
  background: linear-gradient(180deg, $bg-dark-0 0%, $bg-dark-1 100%);
  color: $text-white-0;
  padding-bottom: env(safe-area-inset-bottom);
  padding-bottom: constant(safe-area-inset-bottom);
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: none;

  .form-container {
    margin-top: -20px;
    overflow: hidden auto;
    height: calc(100% + 20px);

    .field-wrapper,
    .send-code-wrapper {
      margin-bottom: 16px;

      &:last-child {
        margin-bottom: 0;
      }
    }

    :deep(.van-field) {
      height: 44px;
      padding: 0 10px;
      background-color: $field-bg-1;
      border-radius: 15px;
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
        height: 44px;
        background: transparent;
        color: $text-white-1;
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
          box-shadow: 0 0 0 30px $field-bg-1 inset !important;
          transition: background-color 5000s ease-in-out 0s;
          caret-color: $text-white-0;
        }
      }

      /* 覆盖 Firefox 浏览器自动填充样式 */
      input:-internal-autofill-selected {
        background-color: rgb(51 63 65) !important;
        color: rgb(255 246 246 / 100%) !important;
      }

      .van-field__right-icon {
        height: 44px;
        color: rgb(187 187 187 / 100%);
        font-size: 16px;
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
        padding: 0 10px;
        background: $primary-color;
        font-family: AppleSDGothicNeo-SemiBold;
        font-size: 12px;
        border: none;
        border-radius: 15px;
        line-height: 44px;
        white-space: nowrap;
        min-width: 90px;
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
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
        width: 18px;
        height: 18px;
        background-color: transparent;
        border: 1px solid rgb(187 187 187 / 100%);
        border-radius: 6px;
        transition: all 0.2s;

        &--checked {
          background-color: $primary-color;
          border-color: $primary-color;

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
    color: $primary-color;
    text-decoration: none;
  }

  :deep(.register-button) {
    width: calc(100% - 20px);
    margin: 0 10px 40px;

    // height: 44px;
    // margin: 0 11px 40px 9px;

    // color: #fff;
    // font-family: AppleSDGothicNeo-SemiBold;
    // font-size: 18px;
    // background-color: $primary-color;
    // border: none;
    // border-radius: 22px;
    // line-height: 21px;

    // &:disabled {
    //   cursor: not-allowed;
    // }

    // &:active:not(:disabled) {
    //   opacity: 0.8;
    // }
  }

  // :deep(.van-popup) {
  //   background-color: #1c1c1e;

  //   .van-picker {
  //     background-color: #1c1c1e;
  //     color: #fff;

  //     .van-picker__toolbar {
  //       background-color: #1c1c1e;
  //       border-bottom: 1px solid rgb(255 255 255 / 10%);

  //       .van-picker__title {
  //         color: #fff;
  //       }

  //       .van-picker__cancel,
  //       .van-picker__confirm {
  //         color: $primary-color;
  //         font-family: AppleSDGothicNeo-SemiBold;
  //       }
  //     }

  //     .van-picker__columns {
  //       .van-picker-column__item {
  //         color: #fff;

  //         &--selected {
  //           color: $primary-color;
  //           font-family: AppleSDGothicNeo-SemiBold;
  //         }
  //       }
  //     }
  //   }
  // }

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
      width: 14px;
      height: 13px;
    }

    :deep(.password-display) {
      width: 15px;
      height: 10px;
    }
  }
}
</style>
