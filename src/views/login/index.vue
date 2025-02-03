<template>
  <div class="login-page">
    <BackButton :visible="false" />
    <Logo />

    <div class="tab-container">
      <div class="tab-item" :class="{ active: currentTab === 'login' }" @click="switchTab('login')">
        {{ TEXTS.TABS.SIGN_IN }}
      </div>
      <div
        class="tab-item"
        :class="{ active: currentTab === 'register' }"
        @click="switchTab('register')"
      >
        {{ TEXTS.TABS.REGISTER }}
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
        ref="phoneLoginRef"
      />

      <div v-if="currentTab === 'login'" class="action-links">
        <van-checkbox
          v-model="isRemember"
          icon-size="18"
          :icon="checked => (checked ? 'success' : '')"
          ><span style="color: #fff">{{ TEXTS.BUTTONS.REMEMBER_ME }}</span></van-checkbox
        >
        <router-link :to="{ name: ROUTES.FORGOT_PASSWORD }" class="link">{{
          TEXTS.LINKS.FORGOT_PASSWORD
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
        {{ currentTab === 'login' ? TEXTS.BUTTONS.SIGN_IN : TEXTS.BUTTONS.REGISTER }}
      </van-button>
    </div>
    <div class="bottom-container"></div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { showToast } from 'vant'
import { loginApi } from '@server/api/login'
import { registerApi } from '@server/api/register'
import LoginItem from './components/LoginItem.vue'
import RegisterItem from './components/RegisterItem.vue'
import { PROP_USER_ACOUNT } from '@constants/enums'
import { MESSAGES } from '@constants/messages'
import { TEXTS } from '@constants/texts'
import { ROUTES } from '@constants/routes'
import Logo from '@components/common/Logo.vue'
import BackButton from '@components/common/BackButton.vue'

const router = useRouter()
const route = useRoute()
console.log(route.query)
const currentTab = ref(route.query.isRegister ? 'register' : 'login')
const isRemember = ref(!!localStorage.getItem(PROP_USER_ACOUNT))
const loginLoading = ref(false)
const canLogin = ref(false)
const loginRef = ref(null)
const phoneLoginRef = ref(null)

// 切换标签
const switchTab = tab => {
  currentTab.value = tab
  // 重置状态
  loginLoading.value = false
  canLogin.value = false
}

// 处理登录提交
const handleSubmit = () => {
  // 先验证表单
  const currentRef = currentTab.value === 'login' ? loginRef.value : phoneLoginRef.value
  if (!currentRef?.canSubmit()) {
    return
  }

  // 触发当前激活组件的登录方法
  currentRef.handleLogin()
}

// 处理登录响应
const handleLogin = async formData => {
  console.log('formData:111 ', formData)
  try {
    loginLoading.value = true // 开始加载
    canLogin.value = false // 禁用按钮

    const loginParams = {
      password: formData.password,
      way: 0,
      email: formData.email
    }

    await loginApi(loginParams)
    window.fbq && window.fbq('track', 'Login')
    if (isRemember.value) {
      localStorage.setItem(PROP_USER_ACOUNT, JSON.stringify(formData))
    } else {
      localStorage.removeItem(PROP_USER_ACOUNT)
    }
    showToast(MESSAGES.SUCCESS.LOGIN)
    router.push({ name: ROUTES.HOME })
  } catch (error) {
    showToast(error.message || TEXTS.ERRORS.LOGIN.FAILED)
  } finally {
    loginLoading.value = false
    // 根据表单验证状态恢复按钮可用性
    canLogin.value = !!formData.email && !!formData.password
  }
}

// 注册响应
const handleRegister = async formData => {
  console.log('formData:111 ', formData)
  try {
    loginLoading.value = true // 开始加载

    const registerParams = {
      countryId: formData.countryId,
      email: formData.email,
      otp: formData.verificationCode,
      password: formData.password,
      phone: formData.phone,
      invitationCode: formData.referrer,
      sourceType: 1
    }

    const proChannelCode = route.query.channelCode || localStorage.getItem('uni-pro-channel-code')
    // 如果有渠道码则添加到参数中
    if (proChannelCode) {
      registerParams.proChannelCode = proChannelCode
    }

    // 调用注册接口
    await registerApi(registerParams)
    showToast(MESSAGES.SUCCESS.REGISTER)
    // 注册成功后跳转到登录页面
    currentTab.value = 'login'
    fbq && fbq('track', 'CompleteRegistration')
  } catch (error) {
    showToast(error.message || TEXTS.ERRORS.REGISTER.FAILED)
  } finally {
    loginLoading.value = false
  }
}
</script>

<style lang="scss" scoped>
.login-page {
  height: 100%;
  padding: 43px 24px 40px;
  background: #03242a;
  color: $text-white-0;
  padding-bottom: constant(safe-area-inset-bottom);
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: none;
  overflow: hidden auto;
  position: relative;
  .bottom-container {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 143px;
    overflow: hidden;
    &::after {
      content: '';
      position: absolute;
      bottom: -140px;
      left: -101px;
      width: 577.77px;
      height: 283px;
      background-image: url('@/assets/images/page_footer_bac@2x.png');
      background-size: cover;
    }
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
          width: 25px;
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
    .action-links {
      display: flex;
      justify-content: space-between;
      margin: 15px 0 40px;

      .link {
        color: $text-white-0;
        font-size: 14px;
        text-decoration: none;
      }
    }

    :deep(.login-button) {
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
