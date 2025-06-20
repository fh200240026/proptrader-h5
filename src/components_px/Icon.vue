<template>
  <svg class="icon" aria-hidden="true" :style="{ fontSize: `${props.size}px` }">
    <use :xlink:href="`#icon-${props.icon}`"></use>
  </svg>
</template>

<script setup>
const props = defineProps({
  icon: {
    type: String,
    default: ''
  },
  size: {
    type: Number,
    default: 14
  }
})
</script>

<style lang="scss" scoped>
.icon {
  width: 1em;
  height: 1em;
  vertical-align: -0.15em;
  fill: currentColor;
  overflow: hidden;
}
</style>
