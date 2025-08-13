<template>
  <div class="chat-con" :style="{ borderRadius: props.hideHeader ? '0' : '20px' }">
    <div class="header">
      <div v-if="!props.hideHeader" class="header-title">
        <span>{{ $t('CHAT.TITLE') }}</span>
        <img class="close-img" src="@/assets/images/chat/close.png" alt="" @click="handleClose" />
      </div>
      <slot name="header"></slot>
    </div>
    <div
      class="body"
      :style="{ height: props.hideHeader ? 'calc(100% - 47px)' : 'calc(100% - 42px)' }"
    >
      <HumanChat v-if="!isRestart" :isShow="props.isShow" />
    </div>
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { ROUTES } from '@/constants/routes'
import { Warning } from '@element-plus/icons-vue'
import dayjs from 'dayjs'
import { ElMessageBox } from 'element-plus'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useCurrentUserInfoStore } from '@/stores/get-current-user-info'
import AIChat from './AIChat.vue'
import HumanChat from './HumanChat.vue'

const props = defineProps({
  hideHeader: {
    type: Boolean,
    default: false
  },
  isShow: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['close'])

const handleClose = () => {
  emit('close')
}

const router = useRouter()
const { t } = useI18n()
const startDate = dayjs().format('MM/DD HH:mm')
const type = ref('human')
const token = ref(Cookies.get('VEBSON_PROP_TRADER_TOKEN'))
const currentUserInfoStore = useCurrentUserInfoStore()
const { userInfo } = storeToRefs(currentUserInfoStore)

const isRestart = ref(false)

// 登录/取消登录重启组件
watch(
  () => userInfo.value,
  () => {
    setTimeout(() => {
      isRestart.value = true
      setTimeout(() => {
        isRestart.value = false
      }, 300)
    }, 300)
  }
)
</script>

<style lang="scss" scoped>
.chat-con {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  border-radius: 20px;
  overflow: hidden;
  background-color: #111111;
  color: #fff;

  &::before {
    content: '';
    display: block;
    width: 100%;
    height: 540px;
    max-height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    background-image: url('@/assets/images/chat/bac.png');
    background-repeat: no-repeat;
    background-size: cover;
    pointer-events: none;
  }

  .header {
    .header-title {
      padding-top: 20px;
      text-align: center;
      font-weight: 600;
      font-style: SemiBold;
      font-size: 22px;
      line-height: 100%;
      letter-spacing: 0%;
      text-align: center;
      vertical-align: middle;
      position: relative;
      .close-img {
        width: 20px;
        position: absolute;
        right: 20px;
        top: 20px;
        cursor: pointer;
      }
    }
  }
  .body {
    height: calc(100% - 42px);
    flex: 1;
  }
}
</style>
