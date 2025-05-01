<template>
  <div class="btn-group">
    <div class="btn login" @click="handleGoLogin()">
      {{ t('BUTTONS.LOGIN') }}
    </div>
    <div class="btn register" @click="handleGoHome()">
      {{ t('BUTTONS.HOME') }}
    </div>
  </div>
</template>

<script setup>
import { ROUTES } from '@/constants/routes'
import router from '@/router'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const handleGoLogin = isRegister => {
  router.push({
    name: ROUTES.LOGIN,
    query: {
      isRegister
    }
  })
}

const handleGoHome = () => {
  router.push({
    name: ROUTES.HOME
  })
}
</script>

<style lang="scss" scoped>
.btn-group {
  display: flex;
  align-items: center;
  width: 100%;

  // padding: 0 30px 75px;
  padding: 0 30px 35px;
  gap: 15px;

  @media screen and (height <= 800px) {
    padding-bottom: 30px;
  }

  .btn {
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    height: 48px;
    color: $text-white-0;
    font-size: 18px;
    font-weight: 500;
    border-radius: 2px;
    border: 1px solid #979797;
    cursor: pointer;

    &.register {
      background-color: $primary-color;
      border-color: transparent;
    }
  }
}
</style>
