<template>
  <TheHeader />
  <motion.div
    class="login-container"
    :initial="{ opacity: 0 }"
    :animate="{ opacity: 1 }"
    :transition="{ duration: 0.8 }"
  >
    <motion.div
      class="login-banner"
      :initial="{ opacity: 0, scale: 1.1 }"
      :animate="{ opacity: 1, scale: 1 }"
      :transition="{ duration: 1.2, delay: 0.2 }"
    ></motion.div>
    <motion.div
      class="login-form-wrapper"
      :initial="{ opacity: 0, x: 50 }"
      :animate="{ opacity: 1, x: 0 }"
      :transition="{ duration: 0.8, delay: 0.4 }"
    >
      <div class="login-page">
        <div>
          <motion.div
            class="form-container"
            :initial="{ opacity: 0, y: 40 }"
            :animate="{ opacity: 1, y: 0 }"
            :transition="{ duration: 0.6, delay: 0.8 }"
          >
            <motion.div
              :key="viewMode"
              :initial="{ opacity: 0, x: viewMode === 'login' ? -30 : 30 }"
              :animate="{ opacity: 1, x: 0 }"
              :transition="{ duration: 0.5 }"
            >
              <login-item
                v-if="viewMode === 'login'"
                v-model:loading="loginLoading"
                v-model:can-login="canLogin"
                @login="handleLogin"
                @switch-to-register="switchView('register')"
                @switch-to-forgot-password="switchView('forgot-password')"
                ref="loginRef"
              />
              <register-item
                v-else-if="viewMode === 'register'"
                v-model:loading="loginLoading"
                v-model:can-login="canLogin"
                @register="handleRegister"
                @switch-to-login="switchView('login')"
                :invite-code="inviteCode"
                ref="registerRef"
              />
              <forgot-password-item
                v-else
                v-model:loading="loginLoading"
                v-model:can-submit="canLogin"
                @forgot-password="handleForgotPassword"
                @switch-to-login="switchView('login')"
                ref="forgotPasswordRef"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  </motion.div>
</template>

<script setup>
import TheHeader from '@/components/layout/TheHeader.vue'
import { ref, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { showToast } from 'vant'
import { loginApi } from '@server/api/login'
import { registerApi } from '@server/api/register'
import { forgetPasswordApi } from '@server/api/forget-password'
import LoginItem from './components/LoginItem.vue'
import RegisterItem from './components/RegisterItem.vue'
import ForgotPasswordItem from './components/ForgotPasswordItem.vue'
import { PROP_USER_ACOUNT } from '@constants/enums'
import { MESSAGES } from '@constants/messages'
import { ROUTES } from '@constants/routes'
import { useAppsFlyerStore } from '@/stores/appsFlyer'
import { saveProBurialPointLogApi } from '@/server/api/save-pro-burial-point-log'
import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'
import { motion } from 'motion-v'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const viewMode = ref(
  route.query.isRegister === 'true'
    ? 'register'
    : route.query.isForgotPassword === 'true'
      ? 'forgot-password'
      : 'login'
)
const loginLoading = ref(false)
const canLogin = ref(false)
const loginRef = ref(null)
const registerRef = ref(null)
const forgotPasswordRef = ref(null)
const inviteCode = ref(route.query.inviteCode || '')

watch(
  () => [route.query.isRegister, route.query.isForgotPassword],
  ([isRegister, isForgotPassword]) => {
    if (isRegister === 'true') {
      switchView('register')
    } else if (isForgotPassword === 'true') {
      switchView('forgot-password')
    } else {
      switchView('login')
    }
  }
)

const switchView = mode => {
  viewMode.value = mode
  canLogin.value = false
  loginLoading.value = false

  // 同步更新路由参数
  const query = { ...route.query }
  if (mode === 'register') {
    query.isRegister = 'true'
    delete query.isForgotPassword
  } else if (mode === 'forgot-password') {
    query.isForgotPassword = 'true'
    delete query.isRegister
  } else {
    delete query.isRegister
    delete query.isForgotPassword
  }

  router.replace({ query })
}

// 处理登录响应
const { isApp, versionId, deviceId, packageName } = useAppsFlyerStore()
const handleLogin = async formData => {
  console.log('formData:111 ', formData)
  try {
    loginLoading.value = true // 开始加载
    canLogin.value = false // 禁用按钮

    const loginParams = {
      password: formData.password,
      way: 0,
      email: formData.email,
      deviceId
    }

    await loginApi(loginParams)

    if (formData.isRemember) {
      localStorage.setItem(
        PROP_USER_ACOUNT,
        JSON.stringify({
          email: formData.email,
          password: formData.password
        })
      )
    } else {
      localStorage.removeItem(PROP_USER_ACOUNT)
    }

    // 第三步：登录成功埋点
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.LOGIN_SUCCESS,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.LOGIN_SUCCESS]
      })
    )

    showToast(MESSAGES.SUCCESS.LOGIN)
    router.push({ name: ROUTES.PC.PROP_TRADER_HOME })
  } catch (error) {
    showToast(error.message || t('ERRORS.LOGIN.FAILED'))
  } finally {
    loginLoading.value = false
    canLogin.value = !!formData.email && !!formData.password
  }
}

// 注册响应
const handleRegister = async formData => {
  console.log('formData:111 ', formData, isApp)
  try {
    loginLoading.value = true // 开始加载

    const registerParams = {
      countryId: formData.countryId,
      email: formData.email,
      otp: formData.verificationCode,
      password: formData.password,
      phone: formData.phone,
      invitationCode: formData.referrer,
      sourceType: 1,
      deviceType: isApp ? 1 : 0,
      appVersion: versionId,
      deviceId,
      packageName,
      registerType: formData.registerType
    }

    const proChannelCode = route.query.channelCode || localStorage.getItem('uni-pro-channel-code')
    if (proChannelCode) {
      registerParams.proChannelCode = proChannelCode
    }

    await registerApi(registerParams)
    showToast(MESSAGES.SUCCESS.REGISTER)

    // 注册成功后保存账户信息
    localStorage.setItem(
      PROP_USER_ACOUNT,
      JSON.stringify({
        email: formData.email,
        password: formData.password
      })
    )

    window.fbq && window.fbq('track', 'CompleteRegistration')

    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.LOGIN_SUCCESS,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.LOGIN_SUCCESS]
      })
    )

    router.push({ name: ROUTES.PC.PROP_TRADER_HOME })
  } catch (error) {
    showToast(error.message || t('ERRORS.REGISTER.FAILED'))
    if (error.code === '1007') {
      switchView('login')
    }
  } finally {
    loginLoading.value = false
  }
}

// 忘记密码响应
const handleForgotPassword = async formData => {
  console.log('forgotPassword:111 ', formData)
  try {
    loginLoading.value = true // 开始加载

    await forgetPasswordApi({
      email: formData.email,
      otp: formData.verificationCode,
      newPassword: formData.password
    })

    showToast(MESSAGES.SUCCESS.RESET_PASSWORD)
    // 重置密码成功后跳转到登录页面
    switchView('login')
  } catch (error) {
    showToast(error.message || t('ERRORS.PASSWORD.RESET_FAILED'))
  } finally {
    loginLoading.value = false
  }
}

onMounted(() => {
  const pointType =
    viewMode.value === 'register'
      ? BURIAL_POINT_TYPE.PV_GUIDE_PAGE
      : BURIAL_POINT_TYPE.PV_LOGIN_PAGE
  Promise.resolve(
    saveProBurialPointLogApi({
      pointType,
      type: BURIAL_EVENT_TYPE_MAP[pointType]
    })
  )
})
</script>

<style lang="scss" scoped>
.login-container {
  display: flex;
  width: 100%;
  height: 100vh;
  box-sizing: border-box;
  background: #020b1d;
  font-family: Poppins;
  line-height: normal;

  *:not(.van-icon, .van-icon *) {
    font-family: Poppins;
  }

  :deep(.van-field) {
    border-radius: 0 !important;
    border: 1px solid $primary-light-blue !important;
  }

  :deep(.van-field--error) {
    border-radius: 0 !important;
    border: 0.02rem solid $error-color !important;
  }

  :deep(.van-field__error-message) {
    position: absolute;
    bottom: -0.22rem;
    left: -0.16rem;
    color: $error-color-light !important;
    font-size: 0.12rem !important;
  }
}

.login-banner {
  width: 50%;
  height: 100%;
  background-image: url('@/assets/images/login/login-banner-background.webp');
  background-size: cover;
  background-position: center;
}

.login-form-wrapper {
  display: flex;
  justify-content: center;
  width: 50%;
  overflow-y: auto;
  padding: 0.88rem 0.24rem 0.24rem;
}

.login-page {
  position: relative;
  width: 100%;
  margin: auto 0;
  padding: 0 0.22rem 0.4rem;
  color: $text-white-0;
  max-width: 5.3rem;
  padding-bottom: constant(safe-area-inset-bottom);
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: none;

  // overflow: hidden auto;

  .form-container {
    position: relative;
    z-index: 1;
  }
}

@media (width <= 1024px) {
  .login-container {
    flex-direction: column;
    justify-content: center;
    overflow-y: auto;
  }

  .login-banner {
    display: none;
  }

  .login-form-wrapper {
    width: 100%;
  }
}
</style>
