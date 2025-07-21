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
  isShowWhatsApp.value = data?.isInputWhatsapp !== 1
})
</script>

<style lang="scss" scoped>
.evaluate-item {
  margin: 0 14px 18px;
  border-radius: 10px;
  background-color: #252627;
  padding: 20px 10px;
  z-index: 999;
  .evaluate-title {
    font-family: Poppins;
    font-weight: 600;
    font-style: SemiBold;
    font-size: 14px;
    leading-trim: NONE;
    line-height: 22px;
    letter-spacing: 0px;
    text-align: center;
    margin-bottom: 10px;
  }
  :deep(.rate-con) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
    i {
      font-size: 32px;
    }
    .rate-text {
      font-family: Poppins;
      font-weight: 400;
      font-style: Regular;
      font-size: 12px;
      leading-trim: NONE;
      line-height: 22px;
      letter-spacing: 0px;
      text-align: right;
      text-transform: capitalize;
      color: #8297c0;
    }
  }
  .form-item {
    margin-bottom: 10px;
    :deep(.el-input__wrapper) {
      background-color: transparent;
      box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.1) inset;
      height: 42px;
      input {
        color: #fff;
      }
    }
    :deep(.el-textarea__inner) {
      background-color: transparent;
      box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.1) inset;
      height: 136px;
      color: #fff;
    }
  }
  .error-tip {
    color: $error-color;
    margin-bottom: 10px;
  }
  .btn-con {
    width: 120px;
    height: 38px;
    opacity: 1;
    padding-top: 10px;
    padding-right: 40px;
    padding-bottom: 10px;
    padding-left: 40px;
    gap: 10px;
    border-radius: 10px;
    background-color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: Poppins;
    font-weight: 500;
    font-style: Medium;
    font-size: 16px;
    line-height: 100%;
    letter-spacing: 0%;
    text-align: center;
    vertical-align: middle;
    text-transform: capitalize;
    color: #3b76ec;
    margin: 0 auto;
    cursor: pointer;
  }
}
</style>
