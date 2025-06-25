<template>
  <div class="email-login">
    <div
      class="pc-phase-selector"
      v-option-group="{
        value: registerType,
        onChange: handleRegisterTypeConfirm
      }"
    >
      <div class="pc-phase-option" :class="{ active: registerType === 0 }" :data-option="0">
        Email
      </div>
      <div class="pc-phase-option" :class="{ active: registerType === 2 }" :data-option="2">
        Whatsapp
      </div>
    </div>

    <div class="input-wrapper">
      <el-select
        v-model="formData.country"
        :placeholder="t('PLACEHOLDERS.COUNTRY')"
        popper-class="country-select-popper"
        class="country-select-con"
        clearable
        filterable
        @change="onConfirmCountry"
      >
        <template #label>
          <div class="country-label-con">
            <div style="color: #fff; font-size: 16px; font-weight: bold; margin-right: 2.67vw">
              <span
                style="margin-right: 8px"
                :class="['flag-icon', `flag-icon-${countryCode.toLowerCase()}`]"
              ></span>
              <span>{{ formData.country }}</span>
            </div>
          </div>
        </template>
        <el-option
          v-for="item in countries"
          :key="item.value"
          :label="item.text"
          :value="item.value"
        >
          <div class="country-item">
            <span :class="['flag-icon', `flag-icon-${item.countryCode.toLowerCase()}`]"></span>
            <span class="text">{{ item.text }}</span>
            <span class="phone-code">（{{ item.dialCode }}）</span>
          </div>
        </el-option>
      </el-select>
    </div>

    <div class="input-wrapper password-input-wrapper">
      <van-field
        v-model="formData.contact"
        :type="registerType === 0 ? 'email' : 'tel'"
        :placeholder="
          registerType === 2
            ? t('PLACEHOLDERS.WHATSAPP')
            : registerType === 0
              ? t('PLACEHOLDERS.EMAIL')
              : t('PLACEHOLDERS.PHONE')
        "
        clearable
        @blur="handleContactInfoBlur"
      >
      </van-field>
    </div>

    <div class="send-code-wrapper input-wrapper password-input-wrapper">
      <van-field
        v-model="formData.verificationCode"
        type="number"
        :placeholder="t('PLACEHOLDERS.VERIFICATION_CODE')"
        class="code-input"
        clearable
        :disabled="!accountFinished"
        @blur="handleVerifyCodeBlur"
      />
      <van-button
        size="small"
        type="primary"
        class="send-code-btn"
        :loading="sendCodeLoading"
        :disabled="!accountFinished || cooldown > 0 || sendCodeLoading"
        @click="handleSendCode"
      >
        {{ cooldown > 0 ? `${cooldown}s` : t('BUTTONS.SEND_CODE') }}
      </van-button>
    </div>

    <div class="input-wrapper password-input-wrapper">
      <van-field
        v-model="formData.password"
        :type="showPassword ? 'text' : 'password'"
        :placeholder="t('PLACEHOLDERS.PASSWORD')"
        class="password-field"
        clearable
        @blur="handlePasswordBlur"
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

    <div class="input-wrapper password-input-wrapper">
      <van-field
        v-if="[1, 2].includes(registerType)"
        v-model="formData.email"
        :placeholder="t('PLACEHOLDERS.EMAIL')"
        clearable
        @blur="handleAccountInfoBlur"
      />
      <van-field
        v-else
        v-model="formData.phone"
        type="number"
        :placeholder="t('PLACEHOLDERS.PHONE')"
        clearable
        @blur="handleAccountInfoBlur"
      >
        <template #left-icon>
          <span style="color: #fff; font-size: 16px; font-weight: bold; margin-right: 2.67vw">{{
            phoneNumberCode
          }}</span>
        </template>
      </van-field>
    </div>
    <div class="input-wrapper password-input-wrapper">
      <van-field
        v-model="formData.referrer"
        :placeholder="t('PLACEHOLDERS.REFERRER')"
        clearable
        :disabled="!!props.inviteCode"
      />
    </div>

    <div class="consent-section">
      <van-checkbox
        v-model="formData.consent"
        icon-size="12"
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

    <!-- 协议弹窗 -->
    <PolicyModal v-model:open="showPolicyModal" />
  </div>
</template>

<script setup>
import { ref, reactive, watch, onMounted, onUnmounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import { useI18n } from 'vue-i18n'
// import { verifyCode } from '@mock/custom'
import { useCountryListStore } from '@/stores/country-list'
import { sendVerificationCodeApiV2 } from '@api/send-verification-code'
import { MESSAGES } from '@constants/messages'
import { ROUTES } from '@constants/routes'
import { REGEX, VALIDATION } from '@constants/validation'
import { saveProBurialPointLogApi } from '@/server/api/save-pro-burial-point-log'
import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'

import { _getUrlParamValue } from '@/utils'
import { useAppsFlyerStore } from '@/stores/appsFlyer'
import PolicyModal from './PolicyModal.vue'

const { t } = useI18n()
// 图标资源
const showIcon = new URL('@images/icon_display@2x.png', import.meta.url).href
const hideIcon = new URL('@images/icon_hide@2x.png', import.meta.url).href

const props = defineProps({
  loading: Boolean,
  inviteCode: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:loading', 'update:canLogin', 'login', 'switch-tab'])

const router = useRouter()
const showPassword = ref(false)
const countries = ref([])
const registerType = ref(0) // 默认为 邮箱
const cooldown = ref(0)
const sendCodeLoading = ref(false)
const phoneNumberCode = ref('')
const countryCode = ref('')
const phoneNumberLength = ref(0)

// 从appsFlyerStore或props获取referrer
const { referrer } = useAppsFlyerStore()
const initialReferrer = props.inviteCode || referrer || ''

const formData = reactive({
  country: '',
  countryId: '',
  contact: '', // 统一的联系方式输入
  verificationCode: '',
  password: '',
  phone: '', // 手机号字段
  email: '', // 邮箱字段
  referrer: initialReferrer,
  consent: true
})

const accountFinished = computed(() => !!formData.contact)

// 计算属性：是否可以注册
const canRegister = computed(() => {
  const hasBasicFields =
    formData.countryId &&
    formData.contact &&
    formData.verificationCode &&
    formData.password &&
    formData.consent

  if (!hasBasicFields) return false

  // 检查额外必需的字段
  if (registerType.value === 0) {
    // 邮箱注册需要手机号
    return !!formData.phone
  } else {
    // WhatsApp/手机注册需要邮箱
    return !!formData.email
  }
})

// 获取国家列表
const countryListStore = useCountryListStore()

const fetchCountries = async () => {
  try {
    countries.value = await countryListStore.fetchCountryListOptions()
    // 默认选择巴基斯坦
    onConfirmCountry(countries.value.find(item => item.selectedState === 1) || {})
  } catch (error) {
    console.error('Failed to fetch countries:', error)
    showToast(MESSAGES.ERROR.FETCH_COUNTRIES)
  }
}
// 国家改变
const onConfirmCountry = value => {
  const selectedCountry = countries.value.find(item => item.value === value)
  if (selectedCountry) {
    formData.country = selectedCountry.text
    formData.countryId = selectedCountry.value
    phoneNumberCode.value = selectedCountry.dialCode
    countryCode.value = selectedCountry.countryCode
    phoneNumberLength.value = selectedCountry.phoneNumberLength
  }
}

// 倒计时函数
const startCooldown = () => {
  cooldown.value = 120
  const timer = setInterval(() => {
    cooldown.value--
    if (cooldown.value <= 0) {
      clearInterval(timer)
    }
  }, 1000)
}

// 检查联系方式是否完整填写
const isContactInfoComplete = computed(() => {
  if (registerType.value === 0) {
    return REGEX.EMAIL.test(formData.contact)
  } else {
    return REGEX.PHONE.test(formData.contact)
  }
})

// 检查账户信息是否完整填写
const isAccountInfoComplete = computed(() => {
  if (registerType.value === 0) {
    // 邮箱注册，需要检查手机号
    return formData.phone ? REGEX.PHONE.test(formData.phone) : false
  } else {
    // WhatsApp/手机注册，需要检查邮箱
    return formData.email ? REGEX.EMAIL.test(formData.email) : false
  }
})

// 在script部分添加处理函数
const handleContactInfoBlur = () => {
  if (isContactInfoComplete.value) {
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.CONTACT_INFO_COMPLETE,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.CONTACT_INFO_COMPLETE],
        ...(formData.email && { email: formData.email }),
        ...(formData.phone && { phone: formData.phone })
      })
    )
  }
}

const handleAccountInfoBlur = () => {
  if (isAccountInfoComplete.value) {
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.ACCOUNT_INFO_COMPLETE,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.ACCOUNT_INFO_COMPLETE],
        ...(formData.email && { email: formData.email }),
        ...(formData.phone && { phone: formData.phone })
      })
    )
  }
}

const handleVerifyCodeBlur = () => {
  if (formData.verificationCode) {
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.VERIFY_CODE_COMPLETE,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.VERIFY_CODE_COMPLETE]
      })
    )
  }
}

const handlePasswordBlur = () => {
  if (formData.password) {
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.PASSWORD_COMPLETE,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.PASSWORD_COMPLETE]
      })
    )
  }
}

// 监听表单变化
watch(
  formData,
  () => {
    validateAndUpdateStatus()
  },
  { deep: true }
)

// 发送验证码
const handleSendCode = async () => {
  if (!formData.contact) {
    showToast(MESSAGES.ERROR.REQUIRED.EMAIL)
    return
  }

  // 添加邮箱格式验证
  if (registerType.value === 0 && !REGEX.EMAIL.test(formData.contact)) {
    showToast(MESSAGES.ERROR.INVALID.EMAIL)
    return
  }
  // 只在用户填写了手机号时才验证格式
  if (registerType.value !== 0 && !REGEX.PHONE.test(formData.contact)) {
    showToast(MESSAGES.ERROR.INVALID.PHONE)
    return
  }

  try {
    sendCodeLoading.value = true

    // 点击【send code】按钮埋点
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.REGISTER_SEND_CODE,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.REGISTER_SEND_CODE]
      })
    )

    // 第二步：发送验证码事件埋点
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.SEND_CODE_EVENT,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.SEND_CODE_EVENT]
      })
    )

    // 发送验证码
    await sendVerificationCodeApiV2({
      email: registerType.value === 0 ? formData.contact : '',
      phone: registerType.value !== 0 ? formData.contact : '',
      countryId: formData.countryId,
      type: 0,
      platformType: 1,
      registerType: registerType.value,
      version: 'V0525'
    })

    showToast(MESSAGES.SUCCESS.SEND_CODE)
    startCooldown()
  } catch (error) {
    showToast(error.message || t('ERRORS.VERIFICATION.SEND_FAILED'))
    if (error.code === '1007') {
      // 前往登录
      emit('switch-tab')
    }
  } finally {
    sendCodeLoading.value = false
  }
}

const validateForm = () => {
  console.log('formData: ', formData)
  if (!canRegister.value) {
    return false
  }

  // 验证主要联系方式（contact）
  if (!formData.contact) {
    showToast(
      registerType.value === 0
        ? MESSAGES.ERROR.REQUIRED.EMAIL
        : registerType.value === 2
          ? MESSAGES.ERROR.REQUIRED.WHATSAPP
          : MESSAGES.ERROR.REQUIRED.PHONE
    )
    return false
  }

  // 验证主要联系方式格式
  if (registerType.value === 0 && !REGEX.EMAIL.test(formData.contact)) {
    showToast(MESSAGES.ERROR.INVALID.EMAIL)
    return false
  }
  if (registerType.value !== 0 && !REGEX.PHONE.test(formData.contact)) {
    showToast(MESSAGES.ERROR.INVALID.PHONE)
    return false
  }

  // 验证次要联系方式
  if (registerType.value === 0) {
    // 邮箱注册，需要填写手机号
    if (!formData.phone) {
      showToast(MESSAGES.ERROR.REQUIRED.PHONE)
      return false
    }
    if (formData.phone && !REGEX.PHONE.test(formData.phone)) {
      showToast(MESSAGES.ERROR.INVALID.PHONE)
      return false
    }
  } else {
    // WhatsApp/手机注册，需要填写邮箱
    if (!formData.email) {
      showToast(MESSAGES.ERROR.REQUIRED.EMAIL)
      return false
    }
    if (formData.email && !REGEX.EMAIL.test(formData.email)) {
      showToast(MESSAGES.ERROR.INVALID.EMAIL)
      return false
    }
  }

  if (!formData.verificationCode) {
    showToast(MESSAGES.ERROR.REQUIRED.VERIFICATION_CODE)
    return false
  }

  if (!formData.consent) {
    showToast(MESSAGES.ERROR.REQUIRED.CONSENT)
    return false
  }

  return true
}

const validateAndUpdateStatus = () => {
  // 判断是否可以注册
  emit('update:canLogin', canRegister.value)
}

const handleAutoFill = () => {
  setTimeout(validateAndUpdateStatus, 100)
}

const handleLogin = async () => {
  if (!validateForm()) {
    return
  }

  try {
    // Register Account按钮点击埋点
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.REGISTER_ACCOUNT,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.REGISTER_ACCOUNT]
      })
    )

    const registerData = {
      ...formData,
      registerType: registerType.value
    }

    // 根据注册类型设置邮箱和手机号
    if (registerType.value === 0) {
      // 邮箱注册：contact 是邮箱，需要额外的手机号
      registerData.email = formData.contact
      registerData.phone = formData.phone
    } else {
      // WhatsApp/手机注册：contact 是手机号，需要额外的邮箱
      registerData.phone = formData.contact
      registerData.email = formData.email
    }

    const result = await emit('register', registerData)

    // 第六步：注册成功埋点
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.REGISTER_SUCCESS,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.REGISTER_SUCCESS]
      })
    )
  } catch (error) {
    showToast(error.message || t('ERRORS.REGISTER.FAILED'))
  }
}

const showPolicyModal = ref(false)
const handlePrivacyPolicyClick = () => {
  showPolicyModal.value = true
}

const handleRegisterTypeConfirm = value => {
  registerType.value = Number(value)
  formData.contact = ''
  // 清空所有联系方式相关字段，让用户重新填写
  formData.phone = ''
  formData.email = ''
}

onMounted(() => {
  fetchCountries()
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

// 暴露登录方法给父组件
defineExpose({
  handleLogin,
  canSubmit: () => {
    return canRegister.value
  }
})
</script>

<style lang="scss" scoped>
.password-input-wrapper {
  margin-top: 12px;
}

.input-wrapper {
  :deep(.van-field) {
    height: 50px;
    padding: 0 10px;
    background-color: $field-bg-3;
    border-radius: 2px;

    &::after {
      display: none;
    }

    .van-field__left-icon {
      display: flex;
      align-items: center;
      height: 50px;
      color: $text-gray-1;
      font-size: 20px;
      line-height: 50px;
    }

    .van-field__right-icon {
      height: 50px;
      color: $text-gray-1;
      font-size: 16px;
      line-height: 50px;
    }

    .van-field__body {
      height: 100%;
    }

    .van-field__control {
      height: 50px;
      background: transparent;
      color: $text-white-0;
      font-size: 14px;
      line-height: 50px;

      &::placeholder {
        color: rgb(255 255 255 / 50%);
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
        box-shadow: 0 0 0 30px $field-bg-3 inset !important;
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
    margin-right: 5px;

    img {
      width: 15px;
      height: 11px;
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

.send-code-wrapper {
  display: flex;
  gap: 10px;
  align-items: center;

  .code-input {
    flex: 1;
    margin-bottom: 0;

    :deep(.van-field__control) {
      &::placeholder {
        color: rgb(255 255 255 / 50%);
      }

      &:disabled {
        -webkit-text-fill-color: rgb(255 255 255 / 50%) !important;
      }
    }
  }

  .send-code-btn {
    height: 50px;
    padding: 0 20px;
    background: $primary-color;
    font-family: AppleSDGothicNeo-SemiBold;
    font-size: 15px;
    border: none;
    border-radius: 2px;
    line-height: 50px;
    white-space: nowrap;
    min-width: 90px;
  }
}

.consent-section {
  margin: 15px 0;
  padding: 0 9px;

  :deep(.van-checkbox) {
    align-items: flex-start;

    .van-checkbox__label {
      color: #fff;
      font-size: 14px;
      line-height: 22px;
      margin-left: 8px;
    }

    .van-checkbox__icon {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 14px;
      height: 14px;
      background-color: transparent;
      border: 1px solid rgb(187 187 187 / 100%);
      border-radius: 3px;
      transition: all 0.2s;

      &--checked {
        background-color: transparent;
        border-color: $text-white-0;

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
          color: $text-white-0;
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
    font-family: ArialMT;
    font-size: 13px;
    line-height: 16.5px;
  }

  .privacy-link {
    color: $primary-color;
    text-decoration: none;
  }
}

.register-type-selector {
  display: flex;
  align-items: center;
  width: 120px;
  gap: 4px;
  padding-right: 8px;
  cursor: pointer;

  span {
    color: #fff;
    font-size: 14px;
    white-space: nowrap;
  }

  .country-select-con {
    :deep(.el-select__wrapper) {
      padding-left: 0;
    }
  }
}

.country-select-con {
  height: 50px;

  :deep(.el-select__wrapper) {
    height: 100%;
    background-color: #2c364c;
    border: none;
    border-radius: 0;
    box-shadow: none;

    &:hover {
      border: none;
      border-radius: 0;
      box-shadow: none;
    }

    .el-select__placeholder {
      color: #fff;
    }
  }
}
</style>

<style lang="scss">
.country-select-popper {
  .country-item {
    display: flex;
    align-items: center;
    font-size: 15px;

    .text {
      margin-left: 12px;
    }

    .phone-code {
      color: $text-gray-5;
    }
  }
}

.pc-phase-selector {
  position: relative;
  display: flex;
  width: 100%;
  padding: 4px;
  background: rgb(255 255 255 / 10%);
  border-radius: 12px;
  backdrop-filter: blur(10px);
  margin-bottom: 12px;

  .pc-phase-option {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    padding: 12px 16px;
    font-size: 18px;
    font-weight: normal;
    border-radius: 8px;
    line-height: normal;
    cursor: pointer;
    transition: all 0.3s ease;

    &.active {
      background: $primary-color;
      color: #fff;
      font-weight: 600;
    }

    .pc-popular-tag {
      position: absolute;
      top: -8px;
      left: 50%;
      padding: 2px 8px;
      background: $primary-color;
      color: #fff;
      font-size: 10px;
      transform: translateX(-50%);
      border-radius: 4px;
      white-space: nowrap;
    }
  }
}
</style>
