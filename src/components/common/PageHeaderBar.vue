<template>
  <div class="page-header-bar">
    <page-menu />
    <span>
      <img class="icon-btn" src="@/assets/images/icon_chat.png" alt="" @click="handleChat" />
      <!-- <img class="icon-btn" src="@/assets/images/icon_notice.png" alt="" /> -->
    </span>
  </div>
</template>

<script setup>
import PageMenu from './PageMenu.vue'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'

const router = useRouter()
const handleChat = async () => {
  router.push({ name: ROUTES.CHAT })
}
</script>

<style lang="scss" scoped>
.page-header-bar {
  position: relative;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: calc(env(safe-area-inset-top) + 8px) 20px 0;

  .mr-20 {
    margin-right: 20px;
  }

  .icon-btn {
    width: 40px;
    cursor: pointer;

    &.small {
      width: 22px;
    }
  }
}
</style>
