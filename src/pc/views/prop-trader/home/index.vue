<template>
  <div class="home-container">
    <Banner />
    <Work />
    <Challenge />
  </div>
</template>

<script setup>
import Banner from './Banner.vue'
import Work from './Work.vue'
import Challenge from './Challenge.vue'
</script>

<style lang="scss" scoped>
.home-container {
  width: 100%;
  padding: 24px 40px;
}
</style>
