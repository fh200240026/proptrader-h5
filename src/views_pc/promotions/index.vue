<template>
  <div class="promotions-container">
    <div class="promotions-content">
      <div class="module-1">
        <div class="module-1-item">
          <span>Module 1</span>
        </div>
      </div>
      <div class="module-2">
        <div class="module-2-item">
          <span>Module 2</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineOptions({
  name: 'PromotionsPC'
})
</script>

<style lang="scss" scoped>
.promotions-container {
  display: flex;
  justify-content: center;
  width: 100%;

  .promotions-content {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 1920px;
    background-color: #fff;

    .module-1 {
      width: 100%;
      height: 1080px;
      background-color: #666;
    }

    .module-2 {
      width: 100%;
      height: 1080px;
      background-color: #888;
    }
  }
}
</style>
