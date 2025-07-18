<template>
  <div class="chat-container">
    <Chat hide-header>
      <template #header>
        <div class="header-con" @click="handleBack">
          <img class="back-img" src="@/assets/images/chat/back.png" alt="" />
          {{ $t('CHAT.TITLE') }}
        </div>
      </template>
    </Chat>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import Chat from '@/components_px/chat/index.vue'

const { t } = useI18n() // 添加i18n的t函数

const router = useRouter()
const handleBack = () => {
  router.back()
}
</script>

<style lang="scss" scoped>
.chat-container {
  width: 100vw;
  height: 100%;
  background-color: #111111;
  color: #fff;

  // padding-bottom: calc(env(safe-area-inset-bottom) + 55px);
  padding-bottom: env(safe-area-inset-bottom);
  .header-con {
    height: 47px;
    display: flex;
    align-items: center;
    padding: 0 14px;
    font-family: Poppins;
    font-weight: 400;
    font-style: Regular;
    font-size: 18px;
    line-height: 100%;
    letter-spacing: 0%;
    text-align: center;
    text-transform: capitalize;
    .back-img {
      width: 24px;
      margin-right: 8px;
    }
  }
}
</style>
