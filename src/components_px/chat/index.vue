<template>
  <div class="chat-con">
    <div>
      <div class="header">
        <div :style="{ display: 'flex', alignItems: 'center' }">
          <img class="img" src="/logo-v-color.png" alt="" />
          <span :style="{ marginLeft: '15px', fontSize: '14px' }">
            {{ $t('CHAT.beginAt') }} {{ startDate }}{{ type }}
          </span>
        </div>
      </div>
      <!-- <div v-if="type === 'AI'" class="alert-con" @click="handleCheckHuman">
        <el-icon><Warning /></el-icon>
        <div>{{ $t('CHAT.aiTip') }}</div>
      </div> -->
    </div>

    <AIChat v-if="type === 'AI'" @changeType="() => (type = 'Human')" />
    <HumanChat v-else @changeType="() => (type = 'AI')" />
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

const router = useRouter()
const { t } = useI18n()
const startDate = dayjs().format('MM/DD HH:mm')
const type = ref('AI')
const token = ref(Cookies.get('VEBSON_PROP_TRADER_TOKEN'))
const currentUserInfoStore = useCurrentUserInfoStore()
const { userInfo } = storeToRefs(currentUserInfoStore)

const handleCheckHuman = () => {
  if (!token.value) {
    ElMessageBox.confirm(t('CHAT.noLogin'), 'Warning', {
      title: 'Tip',
      type: 'warning'
    })
      .then(() => {
        router.push({ name: ROUTES.LOGIN })
      })
      .catch(() => {})
    return
  }
  type.value = 'human'
}

watch(
  userInfo,
  () => {
    type.value = 'AI'
    token.value = Cookies.get('VEBSON_PROP_TRADER_TOKEN')
  },
  {
    immediate: true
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
  background-color: #e9e5e1;
  background-image: url('@/assets/images/chat_bac.png');

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px;
    color: #333;
    font-size: 18px;
    font-weight: 700;
    background-color: #fff;
    border-bottom: 1px solid #eaeaea;

    .img {
      width: 30px;
      min-width: 30px;
    }
  }

  .alert-con {
    display: flex;
    align-items: center;
    padding: 8px 12px;
    color: rgb(255 255 255);
    font-size: 12px;
    background-color: $primary-color;
    cursor: pointer;
    line-height: 1.6;
    word-wrap: break-word;
    gap: 10px;
  }
}
</style>
