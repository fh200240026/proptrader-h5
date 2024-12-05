<template>
  <div class="me">
    <h1>Me Page</h1>
    <tab-bar />
  </div>
</template>

<script setup>
import TabBar from '@/components/common/TabBar.vue'
</script>

<style lang="scss" scoped>
.me {
  min-height: 100vh;
  background: linear-gradient(180deg, #000 0%, #03242a 100%);
  padding: 20px;
  color: #fff;
}
</style>
