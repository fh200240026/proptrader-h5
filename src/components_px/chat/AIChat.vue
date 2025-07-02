<template>
  <div v-el-loading="loading" class="ai-chat">
    <iframe
      src="/files/aiChat.html"
      width="100%"
      :style="{ height: '100%', border: 'none' }"
      :onLoad="() => (loading = false)"
    ></iframe>
  </div>
</template>

<script setup>
const emit = defineEmits(['changeType'])
const loading = ref(true)

const handleAiMessageCallback = e => {
  console.log(1111, e)
  if (e.data === 'live-chat') {
    emit('changeType')
  }
}

onMounted(() => {
  window.addEventListener('message', handleAiMessageCallback, false)
})

onBeforeUnmount(() => {
  window.removeEventListener('message', handleAiMessageCallback)
})
</script>

<style lang="scss" scoped>
.ai-chat {
  flex: 1;
}
</style>
