<template>
  <div class="success-notification">
    <div class="notification-content">
      <!-- <img src="@/assets/images/arrow-left.svg" class="back-arrow" /> -->
      <span class="success-text">
        <span class="user-name">Susan</span>
        <span class="highlight">successfully</span>
        completed the challenge
      </span>
    </div>
  </div>
</template>

<script setup>
defineOptions({
  name: 'SuccessNotification'
})
</script>

<style lang="scss" scoped>
.success-notification {
  padding: 12px 16px;
  background: rgb(0 0 0 / 30%);

  .notification-content {
    display: flex;
    align-items: center;
    gap: 8px;

    .back-arrow {
      width: 20px;
      height: 20px;
    }

    .success-text {
      color: #fff;
      font-size: 14px;

      .user-name {
        margin-right: 4px;
      }

      .highlight {
        margin: 0 4px;
        color: #00c087;
      }
    }
  }
}
</style>
