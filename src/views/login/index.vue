<template>
  <div class="login-page">
    <BackButton :visible="false" />
    <Logo />

    <div class="tab-container">
      <div class="tab-item" :class="{ active: currentTab === 'email' }" @click="switchTab('email')">
        {{ TEXTS.TABS.EMAIL }}
      </div>
      <div class="tab-item" :class="{ active: currentTab === 'phone' }" @click="switchTab('phone')">
        {{ TEXTS.TABS.PHONE }}
      </div>
    </div>

    <div class="form-container">
      <!-- 根据当前标签显示对应的登录组件 -->
      <email-login
        v-if="currentTab === 'email'"
        v-model:loading="loginLoading"
        v-model:can-login="canLogin"
        @login="handleLogin"
        ref="emailLoginRef"
      />
      <phone-login
        v-else
        v-model:loading="loginLoading"
        v-model:can-login="canLogin"
        @login="handleLogin"
        ref="phoneLoginRef"
      />

      <div class="action-links">
        <router-link :to="{ name: ROUTES.REGISTER }" class="link">{{
          TEXTS.LINKS.REGISTER
        }}</router-link>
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
        {{ TEXTS.BUTTONS.LOGIN }}
      </van-button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import { loginApi } from '@server/api/login'
import EmailLogin from './components/EmailLogin.vue'
import PhoneLogin from './components/PhoneLogin.vue'
import { MESSAGES } from '@constants/messages'
import { TEXTS } from '@constants/texts'
import { ROUTES } from '@constants/routes'
import Logo from '@components/common/Logo.vue'
import BackButton from '@components/common/BackButton.vue'

const router = useRouter()
const currentTab = ref('email')
const loginLoading = ref(false)
const canLogin = ref(false)
const emailLoginRef = ref(null)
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
  const currentRef = currentTab.value === 'email' ? emailLoginRef.value : phoneLoginRef.value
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
      way: currentTab.value === 'email' ? 0 : 1,
      email: currentTab.value === 'email' ? formData.email : undefined,
      phoneNumberCode: currentTab.value === 'email' ? undefined : formData.phoneCode,
      phoneNumber: currentTab.value === 'email' ? undefined : formData.phone
    }

    await loginApi(loginParams)
    // showToast(MESSAGES.SUCCESS.LOGIN)
    router.push({ name: ROUTES.HOME })
    fbq && fbq('track', 'Login')
  } catch (error) {
    showToast(error.message || TEXTS.ERRORS.LOGIN.FAILED)
  } finally {
    loginLoading.value = false
    // 根据表单验证状态恢复按钮可用性
    canLogin.value =
      currentTab.value === 'email'
        ? !!formData.email && !!formData.password
        : !!formData.phone && !!formData.password
  }
}
</script>

<style lang="scss" scoped>
.login-page {
  height: 100%;
  padding: 74px 16px 40px;
  background: linear-gradient(180deg, $bg-dark-0 0%, $bg-dark-1 100%);
  color: $text-white-0;
  padding-bottom: constant(safe-area-inset-bottom);
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: none;
  overflow: hidden auto;

  .tab-container {
    display: flex;
    justify-content: center;
    gap: 40px;
    margin-bottom: 30px;

    .tab-item {
      position: relative;
      color: rgba($text-white-0, 0.5);
      font-size: 16px;
      line-height: 18px;
      padding-bottom: 8px;
      cursor: pointer;

      &.active {
        color: $primary-color;
        font-family: $font-family-bold;
        font-size: 18px;
        line-height: 21px;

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
    .action-links {
      display: flex;
      justify-content: space-between;
      margin: 50px 0 25px;

      .link {
        color: $primary-color;
        font-size: 14px;
        text-decoration: none;
      }
    }

    .login-button {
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
