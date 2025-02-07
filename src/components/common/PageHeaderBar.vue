<template>
  <div class="page-header-bar">
    <page-menu />
    <span>
      <img class="icon-btn" src="@/assets/images/icon_chat.png" alt="" @click="handleChat" />
      <!-- <img class="icon-btn" src="@/assets/images/icon_notice.png" alt="" /> -->
      <img
        v-show="!isApp"
        class="icon-btn ml-16"
        src="@/assets/images/icon_home_download.png"
        alt=""
        @click="handleDownload"
      />
    </span>
  </div>
</template>

<script setup>
import PageMenu from './PageMenu.vue'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { asyncWindowOpen } from '@/utils/window-utils'
import { APP_DOWNLOAD_LINK } from '@/config'
import { useAppsFlyerStore } from '@/stores/appsFlyer'

const { isApp } = useAppsFlyerStore()

const router = useRouter()
const handleChat = async () => {
  router.push({ name: ROUTES.CHAT })
}

const handleDownload = async () => {
  asyncWindowOpen(APP_DOWNLOAD_LINK)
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

  .mr-16 {
    margin-right: 16px;
  }
  .ml-16 {
    margin-left: 16px;
  }

  .icon-btn {
    height: 40px;
    cursor: pointer;

    &.small {
      width: 22px;
    }
  }
}
</style>
