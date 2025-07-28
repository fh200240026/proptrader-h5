<template>
  <div class="trading-view">
    <TheHeader />

    <!-- Content Area -->
    <div class="trading-content">
      <router-view />
    </div>

    <TheFooter />
  </div>
</template>

<script setup>
import TheHeader from '@/components/layout/TheHeader.vue'
import TheFooter from '@/components/layout/TheFooter.vue'

defineOptions({
  name: 'Trading'
})
</script>

<style lang="scss" scoped>
.trading-view {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: Poppins;
  line-height: normal;
  background-color: #000;

  * {
    font-family: Poppins;
  }
}

.trading-content {
  flex: 1;
}

:deep(.section-title) {
  color: #fff;
  font-size: 0.4rem;
  font-weight: 600;
  text-align: center;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}
</style>
