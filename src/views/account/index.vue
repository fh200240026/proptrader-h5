<template>
  <!-- <keep-alive include="account">
    <component :is="AccountView" v-show="isAccountComponent" />
  </keep-alive>
  <router-view v-if="$route.name !== 'account'" /> -->
  <div class="account-view"></div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AccountView from './main/index.vue'

const route = useRoute()
const isAccountComponent = computed(() => {
  return route.name === 'account' ? AccountView : null
})
</script>

<style lang="scss" scoped></style>
