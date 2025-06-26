<template>
  <div v-el-loading="loading" class="ai-chat">
    <iframe
      src="https://www.chatbase.co/chatbot-iframe/EVYsRaq0hbfKiABVt3AN3"
      width="100%"
      :style="{ height: '100%', border: 'none' }"
      :onLoad="() => (loading = false)"
    ></iframe>
  </div>
</template>

<script setup>
const loading = ref(true)
</script>

<style lang="scss" scoped>
.ai-chat {
  flex: 1;
}
</style>
