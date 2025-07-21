<template>
  <div class="evaluate-item">
    <div class="evaluate-title">{{ $t('CHAT.RATE_TITLE') }}</div>
    <div class="rate-con">
      <RateItem v-model:value="value" :disabled="disabled" />
      <span class="rate-text">{{ rateText }}</span>
    </div>
    <template v-if="value === 0">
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
    </template>
    <div class="btn-con" @click="handleChooseRate(value)">{{ $t('CHAT.RATE_BTN') }}</div>
  </div>
</template>

<script setup>
import { conversationScoreV3, isInputWhatsapp } from '@/server/api/chat'
import { ElMessage } from 'element-plus'
import { useI18n } from 'vue-i18n'
import RateItem from './RateItem.vue'
import { onMounted } from 'vue'

const props = defineProps({
  conversationId: {
    type: String,
    default: ''
  }
})
const emit = defineEmits(['success'])

const { t } = useI18n()
const value = ref(1)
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
  if (!value && value !== 0) return
  const token = Cookies.get('VEBSON_PROP_TRADER_TOKEN')
  if (value === 0 && ((isShowWhatsApp.value && !whatsapp.value) || !desc.value)) {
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
      score: value,
      contact: whatsapp.value,
      remark: desc.value
    })
    disabled.value = false
    if (code !== '0000') return
    ElMessage.success(t('CHAT.thank'))
    emit('success', value)
  } catch (error) {
    disabled.value = false
  }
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
  z-index: 999;
  margin: 0 14px 18px;
  padding: 20px 10px;
  border-radius: 10px;
  background-color: #252627;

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
      color: #8297c0;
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
    width: 120px;
    height: 38px;
    margin: 0 auto;
    color: #3b76ec;
    font-family: Poppins;
    font-size: 16px;
    font-weight: 500;
    text-align: center;
    opacity: 1;
    padding: 10px 40px;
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
