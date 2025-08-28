<template>
  <div class="evaluate-item">
    <div v-if="props.isTicket" class="close-btn" @click.stop="handleClose">
      <el-icon><CloseBold /></el-icon>
    </div>
    <div class="evaluate-title">{{ $t('CHAT.RATE_TITLE') }}</div>
    <div v-if="!props.isTicket" class="rate-con">
      <RateItem v-model:value="value" :disabled="disabled" />
      <div v-if="[0, 1].includes(value)" class="btn-con" @click="handleChooseRate(value)">
        {{ $t('CHAT.RATE_BTN') }}
      </div>
      <span class="rate-text">{{ rateText }}</span>
    </div>
    <template v-if="props.isTicket">
      <div v-if="isShowWhatsApp" class="form-item">
        <el-input
          v-model="whatsapp"
          :placeholder="$t('CHAT.whatsappTip')"
          @change="() => (whatsappError = '')"
        ></el-input>
        <div v-if="whatsappError" class="error-tip">{{ whatsappError }}</div>
      </div>
      <div class="form-item">
        <el-input
          v-model="desc"
          type="textarea"
          :placeholder="$t('CHAT.descTip')"
          @change="() => (descError = '')"
        ></el-input>
        <div v-if="descError" class="error-tip">{{ descError }}</div>
      </div>
      <div class="btn-con" @click="handleChooseRate(value)">{{ $t('CHAT.RATE_BTN') }}</div>
    </template>
  </div>
</template>

<script setup>
import { conversationScoreV3, isInputWhatsapp } from '@/server/api/chat'
import { ElMessage } from 'element-plus'
import { useI18n } from 'vue-i18n'
import RateItem from './RateItem.vue'
import { onMounted } from 'vue'
import { CloseBold } from '@element-plus/icons-vue'

const props = defineProps({
  conversationId: {
    type: String,
    default: ''
  },
  isTicket: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits(['success', 'update:isTicket'])

const { t } = useI18n()
const value = ref()
const isShowWhatsApp = ref(true)
const whatsapp = ref('')
const desc = ref('')
const rateText = computed(() => {
  return {
    0: t('CHAT.RATE_TEXT2'),
    1: t('CHAT.RATE_TEXT4')
  }[value.value]
})
const disabled = ref(false)
const whatsappError = ref('')
const descError = ref('')
const whatsappTip = t('CHAT.whatsappTip')
const descTip = t('CHAT.descTip')
const handleChooseRate = async value => {
  if (props.isTicket && ((isShowWhatsApp.value && !whatsapp.value) || !desc.value)) {
    if (isShowWhatsApp.value && !whatsapp.value) {
      whatsappError.value = whatsappTip
    }
    if (!desc.value) {
      descError.value = descTip
    }
    return
  }
  try {
    disabled.value = true
    const { code } = await conversationScoreV3({
      conversationId: props.conversationId,
      ...(props.isTicket
        ? {
            contact: isShowWhatsApp.value ? whatsapp.value : undefined,
            remark: desc.value
          }
        : {
            score: value
          })
    })
    disabled.value = false
    if (code !== '0000') return
    ElMessage.success(t('CHAT.thank'))
    // 如果是倒赞，需要再弹窗工单
    if (!props.isTicket && value === 0) {
      emit('update:isTicket', true)
    } else {
      emit('success', value)
    }
  } catch (error) {
    disabled.value = false
  }
}

const handleClose = () => {
  emit('success')
}

onMounted(async () => {
  const token = Cookies.get('VEBSON_PROP_TRADER_TOKEN')
  if (token) {
    // 登录不填whatsapp
    isShowWhatsApp.value = false
    return
  }
  // 未登录判断是否填写过whatsapp
  const { code, data } = await isInputWhatsapp()
  if (code !== '0000') return
  isShowWhatsApp.value = data?.isInputWhatsapp !== 0
})
</script>

<style lang="scss" scoped>
.evaluate-item {
  position: relative;
  z-index: 999;
  margin: 0 14px 18px;
  padding: 20px 10px;
  border-radius: 10px;
  background-color: #252627;

  .close-btn {
    position: absolute;
    top: 10px;
    right: 10px;
    cursor: pointer;
    color: #fff;
    font-size: 18px;

    &:hover {
      color: $primary-color-pc;
    }
  }

  .evaluate-title {
    font-family: Poppins;
    font-size: 14px;
    font-weight: 600;
    text-align: center;
    font-style: semibold;
    leading-trim: none;
    line-height: 22px;
    letter-spacing: 0;
    margin-bottom: 10px;
  }

  :deep(.rate-con) {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;

    i {
      font-size: 32px;
    }

    .rate-text {
      color: $primary-light-blue;
      font-family: Poppins;
      font-size: 12px;
      font-weight: 400;
      text-align: right;
      font-style: regular;
      leading-trim: none;
      line-height: 22px;
      letter-spacing: 0;
      text-transform: capitalize;
    }
  }

  .form-item {
    margin-bottom: 10px;

    :deep(.el-input__wrapper) {
      background-color: transparent;
      box-shadow: 0 0 0 1px rgb(255 255 255 / 10%) inset;
      height: 42px;

      input {
        color: #fff;
      }
    }

    :deep(.el-textarea__inner) {
      background-color: transparent;
      box-shadow: 0 0 0 1px rgb(255 255 255 / 10%) inset;
      height: 136px;
      color: #fff;
    }
  }

  .error-tip {
    color: $error-color;
    margin-bottom: 10px;
  }

  .btn-con {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100px;
    height: 32px;
    margin: 0 auto;
    padding: 10px 40px;
    color: #3b76ec;
    font-family: Poppins;
    font-size: 16px;
    font-weight: 500;
    text-align: center;
    opacity: 1;
    gap: 10px;
    border-radius: 10px;
    background-color: #fff;
    font-style: medium;
    line-height: 100%;
    letter-spacing: 0%;
    vertical-align: middle;
    text-transform: capitalize;
    cursor: pointer;
  }
}
</style>
