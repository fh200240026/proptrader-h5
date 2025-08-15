<template>
  <div class="accounts-overview-container">
    <!-- 账户列表 -->
    <div class="accounts-section">
      <PCAccountListV2 />
    </div>
    <!-- 账户挑战介绍卡片 -->
    <div class="intro-section">
      <PCChallengeCard :loading="startChallengeLoading" @start-challenge="handleStartChallenge" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import PCAccountListV2 from './components/PCAccountListV2.vue'
import PCChallengeCard from './components/PCChallengeCard.vue'

const router = useRouter()
const startChallengeLoading = ref(false)

// 处理开始挑战
const handleStartChallenge = async balance => {
  if (startChallengeLoading.value) return

  try {
    startChallengeLoading.value = true
    await router.push({
      name: ROUTES.PC.ADD_CHALLENGE,
      query: {
        balance
      }
    })
  } finally {
    startChallengeLoading.value = false
  }
}
</script>

<style lang="scss" scoped>
@use 'sass:color';

.accounts-overview-container {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 30px;
  gap: 30px;

  .page-title {
    margin: 0 0 20px;
    color: #262729;
    font-size: 28px;
    font-weight: bold;
  }

  .intro-section {
    width: 100%;
  }

  .accounts-section {
    width: 100%;
  }
}
</style>
