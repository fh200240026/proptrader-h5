<template>
  <div class="payout-result">
    <PayoutProcessing v-if="status === 'processing'" />
    <PayoutCompleted v-if="status === 'completed'" />
    <PayoutFailed v-if="status === 'failed'" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import PayoutProcessing from './payout-processing.vue'
import PayoutCompleted from './payout-completed.vue'
import PayoutFailed from './payout-failed.vue'

const route = useRoute()
const status = ref('processing') // 默认显示处理中状态

onMounted(() => {
  // 从路由参数获取状态
  if (route.query.status) {
    status.value = route.query.status
  }
})
</script>

<style lang="scss" scoped>
.payout-result {
  display: flex;
  justify-content: center;
  align-items: start;
  min-height: 100vh;
  padding: 30px;
  background: $bg-dark-1;
}
</style>
