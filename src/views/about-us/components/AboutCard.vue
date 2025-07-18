<template>
  <div class="about-card">
    <div class="card" v-pseudo-class:before="'gradient-border-3_2'">
      <h2 class="card-title">{{ title }}</h2>
      <div class="card-content">
        <p v-for="(description, index) in descriptions" :key="index" class="card-description">
          {{ description }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  descriptions: {
    type: Array,
    required: true
  }
})
</script>

<style lang="scss" scoped>
.about-card {
  &:not(:last-child) {
    margin-bottom: 20px;
  }

  .card {
    padding: 10px 6px 6px;
    border-radius: 12px;
    background: $bg-dark-4;
  }

  .card-title {
    margin: 0 0 10px 16px;
    color: #fff;
    font-size: 18px;
    font-weight: 700;
    font-weight: bold;
    line-height: 22px;
    border-left: 4px solid $primary-color;
    padding-left: 15px;
  }

  .card-content {
    padding: 10px 16px;
    border-radius: 8px;

    // background: rgb(255 255 255 / 5%);
    background: $bg-dark-3;

    .card-description {
      margin: 0 0 15px;
      color: #fff;
      font-size: 14px;
      font-weight: 400;
      font-weight: normal;
      line-height: 19px;

      &:last-child {
        margin-bottom: 0;
      }
    }
  }
}
</style>
