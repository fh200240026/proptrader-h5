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

const { t } = useI18n()
const router = useRouter()

const handleRegister = () => {
  console.log('Navigate to registration')
  alert('Registration form/page would open here.')
}
</script>

<style lang="scss" scoped>
.affiliate-get-started-pc {
  padding: 80px 20px;
  color: #fff;
  text-align: center;
  background-color: #01272e;

  h2 {
    font-size: 42px;
    font-weight: bold;
    margin-bottom: 25px;
  }

  p {
    margin: 0 auto 30px;
    color: #b0c8d0;
    font-size: 18px;
    line-height: 1.7;
    max-width: 700px;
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
