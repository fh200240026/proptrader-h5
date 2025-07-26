<template>
  <div class="news-wrapper">
    <router-view />
  </div>
</template>

<script setup>
defineOptions({
  name: 'NewsLayout'
})
</script>

<style lang="scss" scoped>
.news-wrapper {
  min-height: 100vh;
  background-color: #000;
}
</style>
