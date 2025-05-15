<template>
  <div class="chat-container">
    <sub-page-layout :title="t('HOME.ACCOUNTSIZE.CHAT')">
      <div class="content">
        <iframe
          style="width: 100%; height: 100%"
          :src="`${CHAT_LINK}?locale=${locale}`"
          frameborder="0"
        ></iframe>
      </div>
    </sub-page-layout>
  </div>
  <!-- <tab-bar /> -->
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import { CHAT_LINK } from '@config'
// import TabBar from '@/components/common/TabBar.vue'

const { t } = useI18n() // 添加i18n的t函数
const locale = getStoredLocale()
</script>

<style lang="scss" scoped>
.chat-container {
  width: 100vw;
  height: 100%;
  background-color: $bg-dark-1;
  color: $text-white-0;

  // padding-bottom: calc(env(safe-area-inset-bottom) + 55px);
  padding-bottom: calc(env(safe-area-inset-bottom) + 10px);

  .content {
    height: 100%;
    margin: 0 10px;
    border-radius: 20px;
    background-color: #fff;
  }
}
</style>
