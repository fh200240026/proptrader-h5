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
        v-model:loading="loading"
        v-model:can-login="canLogin"
        @login="handleLogin"
        ref="emailLoginRef"
      />
      <phone-login
        v-else
        v-model:loading="loading"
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
        type="primary"
        block
        class="login-button"
        :loading="loading"
        :disabled="!canLogin"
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
const loading = ref(false)
const canLogin = ref(false)
const emailLoginRef = ref(null)
const phoneLoginRef = ref(null)

// 切换标签
const switchTab = tab => {
  currentTab.value = tab
  // 重置状态
  loading.value = false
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
    loading.value = true // 开始加载
    canLogin.value = false // 禁用按钮

    const loginParams = {
      password: formData.password,
      way: currentTab.value === 'email' ? 0 : 1,
      email: currentTab.value === 'email' ? formData.email : undefined,
      phoneNumberCode: currentTab.value === 'email' ? undefined : formData.phoneCode,
      phoneNumber: currentTab.value === 'email' ? undefined : formData.phone
    }

    const response = await loginApi(loginParams)

    if (response.code === '0000') {
      showToast(MESSAGES.SUCCESS.LOGIN)
      localStorage.setItem('token', response.data?.token)
      router.push({ name: ROUTES.HOME })
    } else {
      throw new Error(response.msg || MESSAGES.ERROR.LOGIN)
    }
  } catch (error) {
    showToast(error.message || MESSAGES.ERROR.COMMON)
  } finally {
    loading.value = false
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
  min-height: 100vh;
  background: linear-gradient(180deg, #000 0%, #03242a 100%);
  color: $text-white;
  padding: 74px 16px 40px;

  .tab-container {
    display: flex;
    justify-content: center;
    gap: 40px;
    margin-bottom: 30px;

    .tab-item {
      font-size: 16px;
      line-height: 18px;
      color: rgba($text-white, 0.5);
      padding-bottom: 8px;
      cursor: pointer;
      position: relative;

      &.active {
        font-size: 18px;
        line-height: 21px;
        color: $primary-color;

        &::after {
          content: '';
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          bottom: 0;
          width: 25px;
          height: 3px;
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
        text-decoration: none;
        font-size: 14px;
      }
    }

    .login-button {
      width: 100%;
      height: 44px;
      background-color: $primary-color;
      border: none;
      border-radius: 22px;
      color: $text-white;
      font-size: 18px;
      font-family: AppleSDGothicNeo-SemiBold;
      line-height: 21px;

      &:disabled {
        background-color: rgba($primary-color, 0.5);
        cursor: not-allowed;
      }

      &:active:not(:disabled) {
        opacity: 0.9;
      }
    }
  }
}
</style>
