<template>
  <div class="login-page" :class="{ 'register-page': currentTab === 'register' }">
    <Logo class="logo" v-if="currentTab === 'login'" />
    <RegisterLogo v-else />
    <div>
      <div class="tab-container">
        <div
          class="tab-item"
          :class="{ active: currentTab === 'login' }"
          @click="switchTab('login')"
        >
          {{ t('TABS.SIGN_IN') }}
        </div>
        <div
          class="tab-item"
          :class="{ active: currentTab === 'register' }"
          @click="switchTab('register')"
        >
          {{ t('TABS.REGISTER') }}
        </div>
      </div>

      <div class="form-container">
        <!-- 根据当前标签显示对应的登录组件 -->
        <login-item
          v-if="currentTab === 'login'"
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
          @switch-tab="() => switchTab('login')"
          :invite-code="inviteCode"
          ref="phoneLoginRef"
        />

        <div v-if="currentTab === 'login'" class="action-links">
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
          {{ currentTab === 'login' ? t('BUTTONS.SIGN_IN') : t('BUTTONS.REGISTER') }}
        </van-button>
      </div>
      <!-- <div v-if="currentTab === 'login'" class="bottom-container"></div> -->
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { showToast } from 'vant'
import { loginApi } from '@server/api/login'
import { registerApi } from '@server/api/register'
import LoginItem from './components/LoginItem.vue'
import RegisterItem from './components/RegisterItem.vue'
import RegisterLogo from './components/RegisterLogo.vue'
import { PROP_USER_ACOUNT } from '@constants/enums'
import { MESSAGES } from '@constants/messages'
import { ROUTES } from '@constants/routes'
import Logo from '@components/common/Logo.vue'
import { useAppsFlyerStore } from '@/stores/appsFlyer'
import { saveProBurialPointLogApi } from '@/server/api/save-pro-burial-point-log'
import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const currentTab = ref(route.query.isRegister === 'true' ? 'register' : 'login')
const isRemember = ref(!!localStorage.getItem(PROP_USER_ACOUNT))
const loginLoading = ref(false)
const canLogin = ref(false)
const loginRef = ref(null)
const phoneLoginRef = ref(null)
const inviteCode = ref(route.query.inviteCode || '')

// 切换标签
const switchTab = tab => {
  currentTab.value = tab
  // 重置状态
  loginLoading.value = false
  canLogin.value = false

  // 切换标签时触发PV埋点
  if (tab === 'register') {
    // 访问注册页埋点
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.PV_GUIDE_PAGE,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.PV_GUIDE_PAGE]
      })
    )
  } else {
    // 访问登录页埋点
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.PV_LOGIN_PAGE,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.PV_LOGIN_PAGE]
      })
    )
  }
}

// 处理登录提交
const handleSubmit = () => {
  // 先验证表单
  const currentRef = currentTab.value === 'login' ? loginRef.value : phoneLoginRef.value
  if (!currentRef?.canSubmit()) {
    return
  }

  // 如果是登录tab,添加登录按钮点击埋点
  if (currentTab.value === 'login') {
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.LOGIN_BUTTON,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.LOGIN_BUTTON]
      })
    )
  }

  // 触发当前激活组件的登录方法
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
    router.push({ name: ROUTES.HOME })
  } catch (error) {
    showToast(error.message || t('ERRORS.LOGIN.FAILED'))
  } finally {
    loginLoading.value = false
    // 根据表单验证状态恢复按钮可用性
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
    // 如果有渠道码则添加到参数中
    if (proChannelCode) {
      registerParams.proChannelCode = proChannelCode
    }

    // 调用注册接口
    const result = await registerApi(registerParams)
    showToast(MESSAGES.SUCCESS.REGISTER)

    // 保存用户账号信息（如果记住我被选中）
    if (isRemember.value) {
      localStorage.setItem(
        PROP_USER_ACOUNT,
        JSON.stringify({
          email: formData.email,
          password: formData.password
        })
      )
    }

    // 注册成功后直接登录
    window.fbq && window.fbq('track', 'CompleteRegistration')

    // 登录成功埋点
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.LOGIN_SUCCESS,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.LOGIN_SUCCESS]
      })
    )

    // 直接跳转到首页
    router.push({ name: ROUTES.HOME })
  } catch (error) {
    showToast(error.message || t('ERRORS.REGISTER.FAILED'))
    if (error.code === '1007') {
      // 前往登录
      switchTab('login')
    }
  } finally {
    loginLoading.value = false
  }
}

onMounted(() => {
  // 根据当前标签页触发不同的PV埋点
  if (currentTab.value === 'register') {
    // 访问注册页埋点
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.PV_GUIDE_PAGE,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.PV_GUIDE_PAGE]
      })
    )
  } else {
    // 访问登录页埋点
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: BURIAL_POINT_TYPE.PV_LOGIN_PAGE,
        type: BURIAL_EVENT_TYPE_MAP[BURIAL_POINT_TYPE.PV_LOGIN_PAGE]
      })
    )
  }
})
</script>

<style lang="scss" scoped>
.login-page {
  position: relative;
  z-index: 0;
  min-height: 100%;
  padding: 0 22px 40px;
  background: #0d1b36;
  color: $text-white-0;
  padding-bottom: constant(safe-area-inset-bottom);
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: none;
  overflow: hidden auto;

  &::after {
    position: absolute;
    top: 0;
    left: 0;
    z-index: -1;
    width: 100%;
    height: 100%;
    content: '';
    background-image: url('@/assets/images/login/login-banner-background_mobile.webp');
    background-size: 100% auto;
    background-position: center;
    background-repeat: no-repeat;
  }

  .logo {
    z-index: 1;
  }

  &.register-page {
    display: flex;
    flex-direction: column;
  }

  .bottom-container {
    position: fixed;
    bottom: -76px;
    opacity: 0.3;
    left: 0;
    width: 100%;
    height: 422px;
    background-image: url('@/assets/images/login_bac.png');
    background-size: cover;
  }

  .tab-container {
    display: flex;
    gap: 40px;
    margin-bottom: 24px;

    .tab-item {
      position: relative;
      color: rgba($text-white-0, 0.5);
      font-size: 18px;
      line-height: 21px;
      padding-bottom: 8px;
      cursor: pointer;

      &.active {
        color: $primary-color;
        font-family: $font-family-bold;

        &::after {
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 18px;
          height: 3px;
          content: '';
          transform: translateX(-50%);
          background-color: $primary-color;
          border-radius: 3px;
        }
      }
    }
  }

  .form-container {
    position: relative;
    z-index: 1;
    margin-top: -10px;

    .action-links {
      display: flex;
      justify-content: space-between;
      margin: 15px 0 40px;

      .link {
        color: $text-white-0;
        font-size: 13px;
        text-decoration: none;
      }

      :deep(.van-checkbox) {
        align-items: center;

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
    }

    :deep(.login-button) {
      border-radius: 2px;

      &.van-button--disabled {
        background-color: $bg-dark-7;
        color: $text-white-0;
        opacity: 1;
      }

      // width: 100%;
      // height: 44px;
      // color: $text-white-0;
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
  }
}
</style>
