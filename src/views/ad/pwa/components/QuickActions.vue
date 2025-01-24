<template>
  <div class="quick-actions">
    <div class="actions-container">
      <van-badge
        v-for="action in actions"
        :key="action.type"
        :content="action.badge"
        :dot="action.dot"
      >
        <div
          v-touch
          class="action-item"
          :class="[action.type, { disabled: actionLoading }]"
          @click="handleClick(action.type)"
        />
      </van-badge>
    </div>
  </div>
</template>

<script>
export default {
  name: 'QuickActions'
}
</script>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'

const router = useRouter()
const actionLoading = ref(false)

const actions = [
  {
    type: 'how-it-works'
  },
  {
    type: 'leaderboard'
  },
  {
    type: 'promotions'
  }
]

const handleClick = async type => {
  if (actionLoading.value) return

  try {
    actionLoading.value = true
    switch (type) {
      case 'how-it-works':
        await router.push({ name: ROUTES.CHALLENGE_RULES })
        break
      case 'leaderboard':
        await router.push({ name: ROUTES.LEADERBOARD })
        break
      case 'promotions':
        await router.push({
          name: ROUTES.PROMOTIONS,
          query: { fromAd: true }
        })
        break
    }
  } finally {
    actionLoading.value = false
  }
}
</script>

<style lang="scss" scoped>
.quick-actions {
  width: 100%;
  margin: 25px 0;
  padding: 0 25px;

  .actions-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 325px;

    :deep(.van-badge) {
      flex: none;
      width: 105px;
    }
  }

  .action-item {
    width: 105px;
    height: 105px;
    border-radius: 20px;
    background-size: 100% 100%;
    background-position: center;
    background-repeat: no-repeat;
    cursor: pointer;

    &.disabled {
      opacity: 0.5;
      pointer-events: none;
    }

    &.how-it-works {
      background-image: url('@/assets/images/how it works@2x.png');
    }

    &.leaderboard {
      background-image: url('@/assets/images/leaderboard@2x.png');
    }

    &.promotions {
      background-image: url('@/assets/images/promotions@2x.png');
    }
  }
}
</style>
