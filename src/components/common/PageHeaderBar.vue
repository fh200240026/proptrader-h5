<template>
  <div class="page-header-bar">
    <page-menu v-model="menuShow" />
    <span class="header-actions">
      <div class="icon-btn" @click="handleCopyInviteLink">
        <img class="icon-img" src="@/assets/images/icon_invite.png" alt="" />
        <span class="icon-text">{{ t('BUTTONS.INVITE_FRIENDS') || 'Invite friends' }}</span>
      </div>
      <div class="icon-btn">
        <img
          class="icon-img"
          src="@/assets/images/icon_page-header-download@2x.png"
          alt=""
          @click="handleDownload"
        />
        <span class="icon-text">{{ t('BUTTONS.DOWNLOAD') || 'Download' }}</span>
      </div>
      <!-- <language-switch class="language-switch-container" /> -->
      <!-- <img
        v-show="!isApp"
        class="icon-btn ml-16"
        src="@/assets/images/icon_home_download.png"
        alt=""
        @click="handleDownload"
      /> -->
    </span>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import PageMenu from './PageMenu.vue'
import LanguageSwitch from './LanguageSwitch.vue'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { _downloadFile } from '@/utils'
import { APP_DOWNLOAD_LINK } from '@/config'
import { useAppsFlyerStore } from '@/stores/appsFlyer'
import { getInviteLinkApi } from '@/server/api/get-invite-link'
import { showToast } from 'vant'
import { useI18n } from 'vue-i18n'

const { isApp } = useAppsFlyerStore()
const router = useRouter()
const inviteLink = ref('')
const copyLinkLoading = ref(false)
const { t } = useI18n()
const menuShow = ref(false)
// 获取邀请链接
const fetchInviteLink = async () => {
  try {
    const result = await getInviteLinkApi()
    inviteLink.value = result.data
  } catch (error) {
    console.error('Failed to get invitation link:', error)
  }
}

// 复制邀请链接
const handleCopyInviteLink = async () => {
  if (copyLinkLoading.value) return

  try {
    copyLinkLoading.value = true
    if (!inviteLink.value) {
      await fetchInviteLink()
    }

    if (inviteLink.value) {
      try {
        // Try Clipboard API first
        await navigator.clipboard.writeText(inviteLink.value)
      } catch (err) {
        // Fallback to execCommand if Clipboard API fails
        const tempInput = document.createElement('input')
        tempInput.value = inviteLink.value
        document.body.appendChild(tempInput)
        tempInput.select()
        tempInput.setSelectionRange(0, 99999)
        document.execCommand('copy')
        document.body.removeChild(tempInput)
      }

      showToast({
        message: t('COMMON.COPY_SUCCESS'),
        position: 'middle'
      })
    }
  } catch (error) {
    console.error('Failed to copy invitation link:', error)
    showToast({
      message: t('COMMON.COPY_FAILED'),
      position: 'middle'
    })
  } finally {
    copyLinkLoading.value = false
  }
}

const handleDownload = async () => {
  _downloadFile(APP_DOWNLOAD_LINK)
}

onMounted(() => {
  fetchInviteLink()
})
</script>

<style lang="scss" scoped>
.page-header-bar {
  position: relative;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: calc(env(safe-area-inset-top) + 8px) 20px 0;

  .header-actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .icon-btn {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 3px;
    width: auto;
    min-width: 50px;
    height: 40px;
    padding: 4px 8px;
    border: 0.5px solid rgb(255 255 255 / 50%);
    border-radius: 8px;
    cursor: pointer;

    img {
      width: 16px;
      height: 16px;
      margin-top: 3px;
    }

    &:active {
      opacity: 0.8;
    }
  }

  .icon-text {
    color: #fff;
    font-family: $font-family-sf;
    font-size: 10px;
    font-weight: 500;
  }

  .mr-16 {
    margin-right: 16px;
  }

  .ml-16 {
    margin-left: 16px;
  }

  // .icon-btn {
  //   height: 40px;
  //   cursor: pointer;

  //   &.small {
  //     width: 22px;
  //   }
  // }
}
</style>
