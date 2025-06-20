<template>
  <div
    :style="{ display: 'flex', alignItems: 'center', fontSize: '14px', color: 'rgba(0,0,0,0.88)' }"
  >
    <span style="margin-right: 5px">{{ $t('CHAT.rateChat') }}: </span>
    <el-rate v-model="value" :disabled="disabled" @change="handleChooseRate" />
  </div>
</template>

<script setup>
import { conversationScore } from '@/server/api/chat'
import { ElMessage } from 'element-plus'
import { useI18n } from 'vue-i18n'
const props = defineProps({
  conversationId: {
    type: String,
    default: ''
  }
})
const emit = defineEmits(['success'])

const { t } = useI18n()
const value = ref(5)
const disabled = ref(false)
const handleChooseRate = async value => {
  if (!value) return
  try {
    disabled.value = true
    const { code } = await conversationScore({
      conversationId: props.conversationId,
      score: value
    })
    disabled.value = false
    if (code !== '0000') return
    ElMessage.success(t('CHAT.thank'))
    emit('success', value > 3 ? 1 : 0)
  } catch (error) {
    disabled.value = false
  }
}
</script>

<style lang="scss" scoped></style>
