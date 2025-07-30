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
      <h1 class="title">Get the big discount up to 50%off</h1>
      <p class="subtitle">Create your account right away</p>
    </motion.div>

    <motion.div
      class="register-type-tabs"
      :initial="{ opacity: 0, y: -20 }"
      :animate="{ opacity: 1, y: 0 }"
      :transition="{ duration: 0.5, delay: 0.4 }"
    >
      <div
        class="tab"
        :class="{ active: registerType === 2 }"
        @click="handleRegisterTypeConfirm(2)"
      >
        Whatsapp
      </div>
      <div
        class="tab"
        :class="{ active: registerType === 0 }"
        @click="handleRegisterTypeConfirm(0)"
      >
        Email
      </div>
    </motion.div>

    <motion.div
      class="item-input-wrapper"
      :initial="{ opacity: 0, x: -30 }"
      :animate="{ opacity: 1, x: 0 }"
      :transition="{ duration: 0.5, delay: 0.5 }"
    >
      <el-select
        v-model="formData.country"
        :placeholder="t('PLACEHOLDERS.COUNTRY')"
        popper-class="country-select-popper"
        class="country-select-con"
        :class="{ 'country-select-error': !!countryError }"
        clearable
        filterable
        @change="onConfirmCountry"
        @focus="countryError = ''"
        @clear="countryError = ''"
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

      <!-- 错误信息显示 -->
      <div v-if="countryError" class="country-error-message">
        {{ countryError }}
      </div>
    </motion.div>

    <motion.div
      class="input-wrapper item-input-wrapper"
      :initial="{ opacity: 0, x: -30 }"
      :animate="{ opacity: 1, x: 0 }"
      :transition="{ duration: 0.5, delay: 0.6 }"
    >
      <van-field
        v-model="formData.contact"
        :type="registerType === 0 ? 'email' : 'tel'"
        :placeholder="registerType === 2 ? 'Whatsapp' : 'Email address'"
        clearable
        :error="!!contactError"
        :error-message="contactError"
        @focus="contactError = ''"
        @blur="handleContactInfoBlur"
      >
      </van-field>
    </motion.div>

    <motion.div
      class="send-code-wrapper input-wrapper item-input-wrapper"
      :initial="{ opacity: 0, x: -30 }"
      :animate="{ opacity: 1, x: 0 }"
      :transition="{ duration: 0.5, delay: 0.7 }"
    >
      <van-field
        v-model="formData.verificationCode"
        type="number"
        :placeholder="'Code'"
        class="code-input"
        clearable
        :disabled="!accountFinished"
        :error="!!verificationCodeError"
        :error-message="verificationCodeError"
        @focus="verificationCodeError = ''"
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
        {{ cooldown > 0 ? `${cooldown}s` : 'Send code' }}
      </van-button>
    </motion.div>

    <motion.div
      class="input-wrapper item-input-wrapper"
      :initial="{ opacity: 0, x: -30 }"
      :animate="{ opacity: 1, x: 0 }"
      :transition="{ duration: 0.5, delay: 0.8 }"
    >
      <van-field
        v-model="formData.password"
        :type="showPassword ? 'text' : 'password'"
        :placeholder="'Password'"
        class="password-field"
        clearable
        :error="!!passwordError"
        :error-message="passwordError"
        @focus="passwordError = ''"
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
    </motion.div>

    <motion.div
      class="input-wrapper item-input-wrapper"
      :initial="{ opacity: 0, x: -30 }"
      :animate="{ opacity: 1, x: 0 }"
      :transition="{ duration: 0.5, delay: 0.9 }"
    >
      <van-field
        v-if="[1, 2].includes(registerType)"
        v-model="formData.email"
        :placeholder="'Email address'"
        clearable
        :error="!!emailError"
        :error-message="emailError"
        @focus="emailError = ''"
        @blur="handleAccountInfoBlur"
      />
      <van-field
        v-else
        v-model="formData.phone"
        type="number"
        :placeholder="'Phone Number'"
        clearable
        :error="!!phoneError"
        :error-message="phoneError"
        @focus="phoneError = ''"
        @blur="handleAccountInfoBlur"
      >
        <template #left-icon>
          <span style="color: #fff; font-size: 16px; font-weight: bold; margin-right: 2.67vw">{{
            phoneNumberCode
          }}</span>
        </template>
      </van-field>
    </motion.div>

    <motion.div
      class="input-wrapper item-input-wrapper"
      :initial="{ opacity: 0, x: -30 }"
      :animate="{ opacity: 1, x: 0 }"
      :transition="{ duration: 0.5, delay: 1.0 }"
    >
      <van-field
        v-model="formData.referrer"
        :placeholder="'Referrer (optional)'"
        clearable
        :disabled="!!props.inviteCode"
      />
    </motion.div>

    <motion.div
      class="consent-section"
      :initial="{ opacity: 0, y: 20 }"
      :animate="{ opacity: 1, y: 0 }"
      :transition="{ duration: 0.5, delay: 1.1 }"
    >
      <van-checkbox
        v-model="formData.consent"
        icon-size="13"
        :icon="checked => (checked ? 'success' : '')"
      >
        <span class="consent-text">
          I consent to V Prop Trader using data for product/service information, offers, events and
          application support. You can unsubscribe at any time. For details, please refer to our
          <span class="privacy-link" @click="handlePrivacyPolicyClick">Privacy Policy</span>
        </span>
      </van-checkbox>
    </motion.div>

    <motion.div
      :initial="{ opacity: 0, y: 20 }"
      :animate="{ opacity: 1, y: 0 }"
      :transition="{ duration: 0.5, delay: 1.2 }"
    >
      <van-button
        block
        type="primary"
        class="register-button"
        :loading="loading"
        @click="handleLogin"
      >
        <div class="ellipse"></div>
        Register
      </van-button>
    </motion.div>

    <motion.div
      class="signup-link"
      :initial="{ opacity: 0, y: 20 }"
      :animate="{ opacity: 1, y: 0 }"
      :transition="{ duration: 0.5, delay: 1.4 }"
    >
      Already have an account?
      <span class="link" @click="handleSwitchToLogin">Sign in</span>
    </motion.div>

    <!-- 协议弹窗 -->
    <PolicyModal v-model:open="showPolicyModal" />
  </motion.div>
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
import { motion } from 'motion-v'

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

const emit = defineEmits([
  'update:loading',
  'update:canLogin',
  'login',
  'switch-tab',
  'switch-to-login'
])

const router = useRouter()
const showPassword = ref(false)
const countries = ref([])
const registerType = ref(2) // 默认为 WhatsApp
const cooldown = ref(0)
const sendCodeLoading = ref(false)
const phoneNumberCode = ref('')
const countryCode = ref('')
const phoneNumberLength = ref(0)

// 添加错误状态变量
const contactError = ref('')
const verificationCodeError = ref('')
const passwordError = ref('')
const emailError = ref('')
const phoneError = ref('')
const countryError = ref('')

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
      onConfirmCountry(defaultCountry.value)
    } else if (countries.value.length > 0) {
      // 如果没有 selectedState=1 的数据，选择第一个可用国家作为降级
      onConfirmCountry(countries.value[0].value)
    }
    // 如果连countries都为空，则不做任何操作，保持表单为空状态
  } catch (error) {
    console.error('Failed to fetch countries:', error)
    showToast(MESSAGES.ERROR.FETCH_COUNTRIES)
  }
}
// 国家改变
const onConfirmCountry = value => {
  // 清除错误状态
  countryError.value = ''

  const selectedCountry = countries.value.find(item => item.value === value)
  if (selectedCountry) {
    formData.country = selectedCountry.text
    formData.countryId = selectedCountry.value
    phoneNumberCode.value = selectedCountry.dialCode
    countryCode.value = selectedCountry.countryCode
    phoneNumberLength.value = selectedCountry.phoneNumberLength
  } else {
    formData.country = ''
    formData.countryId = ''
    phoneNumberCode.value = ''
    countryCode.value = ''
    phoneNumberLength.value = 0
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
  console.log(1111, formData.countryId)
  // 判断是否可以注册
  emit('update:canLogin', canRegister.value)
}

const handleAutoFill = () => {
  setTimeout(validateAndUpdateStatus, 100)
}

const handleLogin = async () => {
  // 进行表单验证，显示具体错误信息
  if (!formData.countryId) {
    countryError.value = 'Please select a country'
    return
  }

  if (!formData.contact) {
    contactError.value =
      registerType.value === 0
        ? 'Please enter email address'
        : registerType.value === 2
          ? 'Please enter WhatsApp number'
          : 'Please enter phone number'
    return
  }

  // 验证主要联系方式格式
  if (registerType.value === 0 && !REGEX.EMAIL.test(formData.contact)) {
    contactError.value = 'Please enter a valid email address'
    return
  }
  if (registerType.value !== 0 && !REGEX.PHONE.test(formData.contact)) {
    contactError.value = 'Please enter a valid phone number'
    return
  }

  if (!formData.verificationCode) {
    verificationCodeError.value = 'Please enter verification code'
    return
  }

  if (!formData.password) {
    passwordError.value = 'Please enter password'
    return
  }

  // 验证次要联系方式
  if (registerType.value === 0) {
    // 邮箱注册，需要填写手机号
    if (!formData.phone) {
      phoneError.value = 'Please enter phone number'
      return
    }
    if (formData.phone && !REGEX.PHONE.test(formData.phone)) {
      phoneError.value = 'Please enter a valid phone number'
      return
    }
  } else {
    // WhatsApp/手机注册，需要填写邮箱
    if (!formData.email) {
      emailError.value = 'Please enter email address'
      return
    }
    if (formData.email && !REGEX.EMAIL.test(formData.email)) {
      emailError.value = 'Please enter a valid email address'
      return
    }
  }

  if (!formData.consent) {
    showToast('Please accept the privacy policy')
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
    window.fbq && window.fbq('track', 'CompleteRegistration')
  } catch (error) {
    showToast(error.message || t('ERRORS.REGISTER.FAILED'))
  }
}

const showPolicyModal = ref(false)
const handlePrivacyPolicyClick = () => {
  showPolicyModal.value = true
}

// 切换到登录视图
const handleSwitchToLogin = () => {
  emit('switch-to-login')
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

.register-type-tabs {
  display: flex;
  margin-bottom: 0.24rem;
  gap: 0.2rem;

  .tab {
    position: relative;

    // color: rgb(255 255 255 / 50%);
    color: #fff;
    font-family: Poppins;
    font-size: 0.16rem;
    font-weight: 400;
    padding-bottom: 0.08rem;
    cursor: pointer;
    font-style: normal;
    line-height: normal;

    &.active {
      color: #fff;
      font-size: 0.18rem;
      font-weight: 600;

      &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 0.02rem;
        background-color: #fff;
      }
    }
  }
}

.item-input-wrapper {
  margin-bottom: 0.16rem;

  // 当子元素有错误时，增加底部间距给错误信息更多空间
  &:has(.van-field--error) {
    margin-bottom: 0.4rem;
  }

  // 当国家选择器有错误时，也增加底部间距
  &:has(.country-error-message) {
    margin-bottom: 0.2rem;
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
        // color: rgb(255 255 255 / 50%);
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

.send-code-wrapper {
  display: flex;
  gap: 0.1rem;
  align-items: center;

  .code-input {
    flex: 1;
    margin-bottom: 0;

    :deep(.van-field__control) {
      &::placeholder {
        // color: #888;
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

    &:hover {
      opacity: 0.8;
    }
  }
}

.consent-section {
  margin: 0.2rem 0;
  padding: 0;

  :deep(.van-checkbox) {
    align-items: flex-start;

    .van-checkbox__label {
      color: #888;
      font-size: 0.12rem;
      line-height: 1.5;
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
      border: 0.01rem solid #333;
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

  .consent-text {
    display: inline-block;
    color: #888;
    font-family: ArialMT;
    font-size: 0.12rem;
    line-height: 1.5;
  }

  .privacy-link {
    color: #007bff;
    text-decoration: underline;
  }
}

.register-type-selector {
  display: flex;
  align-items: center;
  width: 1.2rem;
  gap: 0.04rem;
  padding-right: 0.08rem;
  cursor: pointer;

  span {
    color: #fff;
    font-size: 0.14rem;
    white-space: nowrap;
  }

  .country-select-con {
    :deep(.el-select__wrapper) {
      padding-left: 0;
    }
  }
}

.country-select-con {
  height: 0.5rem;

  :deep(.el-select__wrapper) {
    height: 100%;

    // background-color: #2c364c;
    background-color: #020b1d;

    // border: none;
    border: 1px solid $primary-light-blue;
    border-radius: 0;
    box-shadow: none;

    &:hover {
      // border: none;
      border-radius: 0;
      box-shadow: none;
    }

    .el-select__placeholder {
      color: #fff;
    }
  }

  // 错误状态样式
  &.country-select-error {
    :deep(.el-select__wrapper) {
      border-radius: 0;
      border: 0.02rem solid $error-color;
    }
  }
}

// 国家选择器错误信息样式
.country-error-message {
  color: $error-color-light;
  font-size: 0.12rem;
  margin-top: 0.08rem;
  line-height: 1.2;
}

:deep(.register-button) {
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

<style lang="scss">
.country-select-popper {
  .country-item {
    display: flex;
    align-items: center;
    font-size: 0.15rem;

    .text {
      margin-left: 0.12rem;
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
  padding: 0.04rem;
  background: rgb(255 255 255 / 10%);
  border-radius: 0.12rem;
  backdrop-filter: blur(10px);
  margin-bottom: 0.12rem;

  .pc-phase-option {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    padding: 0.12rem 0.16rem;
    font-size: 0.18rem;
    font-weight: normal;
    border-radius: 0.08rem;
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
      top: -0.08rem;
      left: 50%;
      padding: 0.02rem 0.08rem;
      background: $primary-color;
      color: #fff;
      font-size: 0.1rem;
      transform: translateX(-50%);
      border-radius: 0.04rem;
      white-space: nowrap;
    }
  }
}
</style>
