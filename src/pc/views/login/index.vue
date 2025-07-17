<template>
  <TheHeader />
  <div class="login-container">
    <div class="login-banner"></div>
    <div class="login-form-wrapper">
      <div class="login-page">
        <div>
          <div class="title-container">
            <template v-if="viewMode === 'login'">
              <h1 class="title">Welcome to V PROP TRADER</h1>
              <p class="subtitle">Sign in to V PROP TRADER</p>
            </template>
            <template v-else>
              <h1 class="title">Get the big discount up to 50%off</h1>
              <p class="subtitle">Create your account right away</p>
            </template>
          </div>

          <div class="form-container">
            <login-item
              v-if="viewMode === 'login'"
              v-model:loading="loginLoading"
              v-model:can-login="canLogin"
              @login="handleLogin"
              ref="loginRef"
            />
            <register-item
              v-else
              v-model:loading="loginLoading"
              v-model:can-login="canLogin"
              @register="handleRegister"
              :invite-code="inviteCode"
              ref="registerRef"
            />

            <div v-if="viewMode === 'login'" class="action-links">
              <van-checkbox
                v-model="isRemember"
                icon-size="12"
                :icon="checked => (checked ? 'success' : '')"
                ><span class="link" style="color: #fff">{{
                  t('BUTTONS.REMEMBER_ME')
                }}</span></van-checkbox
              >
              <router-link :to="{ name: ROUTES.FORGOT_PASSWORD }" class="link">{{
                t('LINKS.FORGOT_PASSWORD')
              }}</router-link>
            </div>

            <van-button
              block
              type="primary"
              class="login-button"
              :loading="loginLoading"
              :disabled="!canLogin || loginLoading"
              @click="handleSubmit"
            >
              {{ viewMode === 'login' ? 'Sign in' : 'Register' }}
            </van-button>
            <div class="signup-link">
              <template v-if="viewMode === 'login'">
                No account?
                <span class="link" @click="switchView('register')">Sign up</span>
              </template>
              <template v-else>
                Already have an account?
                <span class="link" @click="switchView('login')">Sign in</span>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import TheHeader from '@/components/layout/TheHeader.vue'
import { ref, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { showToast } from 'vant'
import { loginApi } from '@server/api/login'
import { registerApi } from '@server/api/register'
import LoginItem from './components/LoginItem.vue'
import RegisterItem from './components/RegisterItem.vue'
import { PROP_USER_ACOUNT } from '@constants/enums'
import { MESSAGES } from '@constants/messages'
import { ROUTES } from '@constants/routes'
import { useAppsFlyerStore } from '@/stores/appsFlyer'
import { saveProBurialPointLogApi } from '@/server/api/save-pro-burial-point-log'
import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const viewMode = ref(route.query.isRegister ? 'register' : 'login')
const isRemember = ref(!!localStorage.getItem(PROP_USER_ACOUNT))
const loginLoading = ref(false)
const canLogin = ref(false)
const loginRef = ref(null)
const registerRef = ref(null)
const inviteCode = ref(route.query.inviteCode || '')

watch(
  () => route.query.isRegister,
  isRegister => {
    switchView(isRegister ? 'register' : 'login')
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
  } else {
    delete query.isRegister
  }

  router.replace({ query })
}

// 处理登录提交
const handleSubmit = () => {
  const currentRef = viewMode.value === 'login' ? loginRef.value : registerRef.value
  if (!currentRef?.canSubmit()) {
    return
  }

  if (viewMode.value === 'login') {
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.LOGIN_BUTTON,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.LOGIN_BUTTON]
      })
    )
  }

  currentRef.handleLogin()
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

    if (isRemember.value) {
      localStorage.setItem(PROP_USER_ACOUNT, JSON.stringify(formData))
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

    if (isRemember.value) {
      localStorage.setItem(
        PROP_USER_ACOUNT,
        JSON.stringify({
          email: formData.email,
          password: formData.password
        })
      )
    }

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
  background: #000;
  font-family: Poppins;
  line-height: normal;

  *:not(.van-icon, .van-icon *) {
    font-family: Poppins;
  }

  :deep(.van-field) {
    border-radius: 0 !important;
    border: 1px solid #8297c0 !important;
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
  background: #000;
  color: $text-white-0;
  max-width: 5.3rem;
  padding-bottom: constant(safe-area-inset-bottom);
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: none;

  // overflow: hidden auto;

  .title-container {
    margin-bottom: 0.4rem;
    text-align: left;

    .title {
      color: #fff;
      font-size: 0.32rem;
      font-weight: bold;
      font-weight: 600;
      margin-bottom: 0.1rem;
      font-style: normal;
      line-height: normal;
      text-align: center;
    }

    .subtitle {
      color: #8297c0;
      font-size: 0.14rem;
      font-weight: 400;
      font-style: normal;
      line-height: normal;
      text-align: center;
    }
  }

  .form-container {
    position: relative;
    z-index: 1;

    .action-links {
      display: flex;
      justify-content: space-between;
      margin: 0.15rem 0 0.4rem;

      .link {
        color: #3b76ec;
        font-size: 0.14rem;
        text-decoration: none;
        font-style: normal;
        font-weight: 600;
        line-height: normal;
      }

      :deep(.van-checkbox) {
        align-items: center;

        .van-checkbox__label {
          color: #fff;
          font-size: 0.14rem;
          line-height: 0.22rem;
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
          border: 0.01rem solid rgb(187 187 187 / 100%);
          border-radius: 0.03rem;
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

    :deep(.login-button) {
      height: 0.48rem;
      background: linear-gradient(90deg, #5890ff 0%, #05f 100%);
      color: #fff;
      font-size: 0.14rem;
      font-weight: 600;
      border: none;
      border-radius: 0.04rem;
      opacity: 1;
      line-height: normal;

      &.van-button--disabled {
        opacity: 0.5;
      }
    }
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
