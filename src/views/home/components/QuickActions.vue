<template>
  <div class="quick-actions">
    <div class="actions-container">
      <van-badge
        v-for="action in actions"
        :key="action.type"
        :content="action.badge"
        :dot="action.dot"
      >
        <div class="action-item" :class="action.type" />
      </van-badge>
    </div>
  </div>
</template>

<script setup>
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
</script>

<style lang="scss" scoped>
.quick-actions {
  padding: 0 25px;
  margin: 25px 0;
  width: 100%;

  .actions-container {
    width: 325px;
    display: flex;
    justify-content: space-between;
    align-items: center;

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
