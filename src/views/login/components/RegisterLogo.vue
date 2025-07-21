<template>
  <div class="register-logo">
    <div class="logo-item">
      <!-- <img class="img" src="@/assets/images/logo/logo-v-white.png" alt="" /> -->
      <img class="img" src="@/assets/images/logo/logo-v-gradient.png" alt="" />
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
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex: 1;
  min-height: 130px;
  line-height: 1;

  .logo-item {
    display: flex;
    align-items: center;
    font-size: 34px;
    font-weight: 600;

    img {
      width: 55px;
      height: 55px;
    }
  }

  .info {
    font-size: 18px;
    font-weight: 300;
    margin-top: 10px;
  }
}
</style>
