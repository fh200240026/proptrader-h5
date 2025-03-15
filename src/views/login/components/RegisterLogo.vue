<template>
  <div class="register-logo">
    <div class="logo-item">
      <img class="img" src="@/assets/images/logo/vlogo.png" alt="" />
      <span>{{ t('TABS.REGISTER') }}</span>
    </div>
    <div class="info">{{ t('REGISTER.INFO') }}</div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>

<style lang="scss" scoped>
.register-logo {
  padding: 50px 0;
  line-height: 1;
  .logo-item {
    display: flex;
    align-items: center;
    font-size: 34px;
    font-weight: 600;
    img {
      width: 55px;
      height: 46px;
    }
  }
  .info {
    font-size: 18px;
    font-weight: 300;
    margin-top: 10px;
  }
}
</style>
