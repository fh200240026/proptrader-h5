<template>
  <div class="chat-con">
    <div>
      <div class="header">
        <div :style="{ display: 'flex', alignItems: 'center' }">
          <img class="img" src="/logo-v-color.png" alt="" />
          <span :style="{ marginLeft: '15px', fontSize: '14px' }">
            {{ $t('CHAT.beginAt') }} {{ startDate }}
          </span>
        </div>
      </div>
      <div v-if="type === 'AI'" class="alert-con" @click="handleCheckHuman">
        <el-icon><Warning /></el-icon>
        <div>{{ $t('CHAT.aiTip') }}</div>
      </div>
    </div>
    <AIChat v-if="type === 'AI'" />
    <HumanChat v-else />
  </div>
</template>

<script setup>
import { ROUTES } from '@/constants/routes'
import { Warning } from '@element-plus/icons-vue'
import dayjs from 'dayjs'
import { ElMessageBox } from 'element-plus'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import AIChat from './AIChat.vue'
import HumanChat from './HumanChat.vue'

const router = useRouter()
const { t } = useI18n()
const startDate = dayjs().format('MM/DD HH:mm')
const type = ref('AI')
const token = Cookies.get('VEBSON_PROP_TRADER_TOKEN')

const handleCheckHuman = () => {
  if (!token) {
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
</script>

<style lang="scss" scoped>
.chat-con {
  width: 100%;
  height: 100%;
  border-radius: 20px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  position: relative;
  background-color: #e9e5e1;
  background-image: url('@/assets/images/chat_bac.png');
  .header {
    padding: 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid #eaeaea;
    color: #333;
    font-size: 18px;
    font-weight: 700;
    .img {
      width: 30px;
      min-width: 30px;
    }
  }
  .alert-con {
    background-color: $primary-color;
    color: rgb(255, 255, 255);
    cursor: pointer;
    padding: 8px 12px;
    font-size: 12px;
    line-height: 1.6;
    display: flex;
    align-items: center;
    word-wrap: break-word;
    gap: 10px;
  }
}
</style>
