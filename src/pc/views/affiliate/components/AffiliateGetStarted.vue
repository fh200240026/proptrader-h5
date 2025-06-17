<template>
  <div class="affiliate-get-started-pc">
    <h2>{{ t('AFFILIATE.GET_STARTED.TITLE', 'Ready to get started?') }}</h2>
    <p>
      {{
        t(
          'AFFILIATE.GET_STARTED.DESCRIPTION_LINE1',
          "Once you're ready, hit register to find the registration form of our Affiliate Programme."
        )
      }}
      {{
        t(
          'AFFILIATE.GET_STARTED.DESCRIPTION_LINE2',
          "Fill out the form and send it to us. We'll promptly reach out to discuss the specific steps and opportunities awaiting you as our valued partner."
        )
      }}
    </p>
    <button class="register-button" @click="handleRegister">
      {{ t('AFFILIATE.GET_STARTED.REGISTER_BUTTON', 'Register') }}
    </button>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { useAuthStore } from '@/stores/auth-dialog'

const { t } = useI18n()
const router = useRouter()
const { checkIsLogin } = useAuthStore()

const handleRegister = () => {
  // 检查登录状态
  if (checkIsLogin()) {
    // 已登录，跳转到prop trader主页
    router.push({ name: ROUTES.PC.PROP_TRADER_HOME })
  } else {
    // 未登录，跳转到注册页
    router.push({
      name: ROUTES.LOGIN,
      query: { isRegister: true }
    })
  }
}
</script>

<style lang="scss" scoped>
.affiliate-get-started-pc {
  padding: 144px 0;
  color: #fff;
  text-align: center;

  h2 {
    font-size: 64px;
    font-weight: bold;
    line-height: 72px;
    margin-bottom: 25px;
  }

  p {
    margin: 0 auto 48px;
    color: rgb(255 255 255 / 80%);
    font-size: 24px;
    font-weight: bold;
    line-height: 36px;
    max-width: 1248px;
  }

  .register-button {
    padding: 15px 40px;
    color: #fff;
    font-size: 20px;
    font-weight: bold;
    background-color: #e25728;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: background-color 0.3s ease;

    &:hover {
      background-color: rgba(#e25728, 0.9);
    }
  }
}
</style>
