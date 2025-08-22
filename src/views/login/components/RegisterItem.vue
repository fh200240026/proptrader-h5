<template>
  <div class="email-login">
    <div
      class="phase-selector"
      v-option-group="{
        value: registerType,
        onChange: handleRegisterTypeConfirm
      }"
    >
      <div class="phase-option" :class="{ active: registerType === 2 }" :data-option="2">
        Whatsapp
      </div>
      <div class="phase-option" :class="{ active: registerType === 0 }" :data-option="0">Email</div>
    </div>
    <div class="input-wrapper country-field-wrapper">
      <van-field
        class="country-field"
        v-model="formData.country"
        :placeholder="t('PLACEHOLDERS.COUNTRY')"
        readonly
        @click="showCountryPicker = true"
      >
        <template #left-icon>
          <div
            v-if="formData.country"
            style="color: #fff; font-size: 4vw; font-weight: bold; margin-right: 2.67vw"
          >
            <span
              style="margin-right: 8px"
              :class="['flag-icon', `flag-icon-${countryCode.toLowerCase()}`]"
            ></span>
            <span>{{ formData.country }}</span>
          </div>
          <div v-else class="country-placeholder">
            {{ t('PLACEHOLDERS.COUNTRY') }}
          </div>
        </template>
        <template #input
          ><div
            style="width: 100%; color: rgb(255 255 255 / 50%); text-align: right; line-height: 1"
          >
            {{ t('REGISTER.COUNTRY_ANOTHER') }}
          </div></template
        >
        <template #right-icon>
          <van-icon name="arrow" color="#fff" size="16" />
        </template>
      </van-field>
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
          <span style="color: #fff; font-size: 4vw; font-weight: bold; margin-right: 2.67vw">{{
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
    <!-- 使用公共的国家选择器组件 -->
    <CountryPicker
      v-model="showCountryPicker"
      v-model:countryId="formData.countryId"
      :columns="countries"
      @confirm="onConfirmCountry"
    />

    <!-- 使用 SinglePicker 组件 -->
    <SinglePicker
      v-model="showRegisterTypePicker"
      :columns="registerTypeOptions"
      :title="t('PICKERS.REGISTER_TYPE')"
      @confirm="handleRegisterTypeConfirm"
    />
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
import CountryPicker from '@/components/common/CountryPicker.vue'
import SinglePicker from '@/components/common/SinglePicker.vue'
import { _getUrlParamValue } from '@/utils'
import { useAppsFlyerStore } from '@/stores/appsFlyer'
import { trackType7 } from '@/server/api/save-event-tracking-log'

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
const showCountryPicker = ref(false)
const countries = ref([])
const registerType = ref(2) // 默认为 whatsapp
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

    // 优先选择 selectedState=1 的国家（客户IP所属国家）
    const defaultCountry = countries.value.find(item => item.selectedState === 1)

    if (defaultCountry) {
      // 找到IP所属国家，自动选中
      onConfirmCountry(defaultCountry)
    } else if (countries.value.length > 0) {
      // 如果没有 selectedState=1 的数据，选择第一个可用国家作为降级
      onConfirmCountry(countries.value[0])
    }
    // 如果连countries都为空，则不做任何操作，保持表单为空状态
  } catch (error) {
    console.error('Failed to fetch countries:', error)
    showToast(MESSAGES.ERROR.FETCH_COUNTRIES)
  }
}
// 国家选择器确认事件
const onConfirmCountry = value => {
  const selectedCountry = value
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
const handleContactInfoBlur = () => {}

const handleAccountInfoBlur = () => {}

const handleVerifyCodeBlur = () => {}

const handlePasswordBlur = () => {}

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
  // 添加埋点
  trackType7._trackSendCode()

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

  // 判断是否含有emoji表情
  let iconRule =
    /[\uD83C|\uD83D|\uD83E][\uDC00-\uDFFF][\u200D|\uFE0F]|[\uD83C|\uD83D|\uD83E][\uDC00-\uDFFF]|[0-9|*|#]\uFE0F\u20E3|[0-9|#]\u20E3|[\u203C-\u3299]\uFE0F\u200D|[\u203C-\u3299]\uFE0F|[\u2122-\u2B55]|\u303D|[\A9|\AE]\u3030|\uA9|\uAE|\u3030/gi

  if (formData.contact && iconRule.test(formData.contact)) {
    showToast(
      `${
        registerType.value === 2
          ? t('PLACEHOLDERS.WHATSAPP')
          : registerType.value === 0
            ? t('PLACEHOLDERS.EMAIL')
            : t('PLACEHOLDERS.PHONE')
      } cannot contain emoji`
    )
    return false
  }
  if (formData.verificationCode && iconRule.test(formData.verificationCode)) {
    showToast(`${t('PLACEHOLDERS.VERIFICATION_CODE')} cannot contain emoji`)
    return false
  }
  if (formData.password && iconRule.test(formData.password)) {
    showToast('Password cannot contain emoji')
    return false
  }
  if (formData.email && iconRule.test(formData.email)) {
    showToast(`${t('PLACEHOLDERS.EMAIL')} cannot contain emoji`)
    return false
  }
  if (formData.phone && iconRule.test(formData.phone)) {
    showToast(`${t('PLACEHOLDERS.PHONE')} cannot contain emoji`)
    return false
  }
  if (formData.referrer && iconRule.test(formData.referrer)) {
    showToast(`${t('PLACEHOLDERS.REFERRER')} cannot contain emoji`)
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
  // 添加注册埋点
  trackType7._trackRegister()

  if (!validateForm()) {
    return
  }

  try {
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
  } catch (error) {
    showToast(error.message || t('ERRORS.REGISTER.FAILED'))
  }
}

const handlePrivacyPolicyClick = () => {
  router.push({
    name: ROUTES.PRIVACY_POLICY,
    query: { showBack: 'true' }
  })
}

const showRegisterTypePicker = ref(false)
const registerTypeOptions = ['WhatsApp', 'Email']
const registerTypeText = computed(() => {
  return registerType.value === 2 ? 'WhatsApp' : 'Email'
})

const handleRegisterTypeConfirm = value => {
  const newType = Number(value)

  // 添加埋点
  if (newType === 2) {
    trackType7._trackWhatsapp()
  } else if (newType === 0) {
    trackType7._trackEmail()
  }

  registerType.value = newType
  // 清空所有联系方式相关字段，让用户重新填写
  formData.contact = ''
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
// 阶段选择器
.phase-selector {
  position: relative;
  display: flex;
  justify-content: center;
  width: 100%;
  height: 44px;
  margin: 0 auto 16px;
  padding: 2px;
  background: rgba(#fff, 10%);
  border-radius: 2px;
  overflow: visible;
  margin-bottom: 12px;

  .popular-tag {
    position: absolute;
    top: -10px;
    left: -2px;
    z-index: 1;

    .popular-icon {
      width: 55px;
      height: 18px;
      object-fit: contain;
    }
  }

  .phase-option {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    height: 40px;
    font-family: $font-family-sf-ui-display;
    font-size: 15px;
    font-weight: 500;
    border-radius: 2px;

    &:active {
      opacity: 0.8;
    }

    &.active {
      background: $primary-color;
    }
  }
}

.country-field-wrapper {
  :deep(.country-placeholder) {
    color: rgb(255 255 255 / 50%);
    font-size: 14px;
    line-height: 50px;
  }
}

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
  gap: 4px;
  padding-right: 8px;
  cursor: pointer;

  span {
    color: #fff;
    font-size: 14px;
    white-space: nowrap;
  }
}
</style>
