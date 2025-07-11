<template>
  <div v-el-loading="{ show: loading }" class="mobile-account-table">
    <div v-for="(step, stepIndex) in tableData" :key="stepIndex" class="step-card">
      <div class="step-header">{{ step.title }} - {{ step.subtitle }}</div>
      <div class="step-body">
        <div v-for="(item, itemIndex) in step.items" :key="itemIndex" class="step-row">
          <div class="row-label">
            <svg class="arrow-down" width="8" height="5" viewBox="0 0 8 5" fill="none">
              <path d="M1 1L4 4L7 1" stroke="#8297C0" stroke-linecap="round" />
            </svg>
            {{ item.title }}
          </div>
          <div class="row-value">
            <template v-if="item.title === 'Fees'">
              <span class="price-main">{{ item.value }}</span>
              <span v-if="item.originalPrice" class="price-original">{{ item.originalPrice }}</span>
            </template>
            <template v-else>
              {{ item.value }}
            </template>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  tableData: {
    type: Array,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  }
})
</script>

<style lang="scss" scoped>
.mobile-account-table {
  width: 100%;
  padding: 0 0.2rem;
}

.step-card {
  margin-bottom: 0.2rem;
  border-radius: 0.2rem;
  overflow: hidden;
  background: linear-gradient(
    180deg,
    rgb(147 157 255 / 8%) 0%,
    rgb(204 228 255 / 2%) 59.38%,
    rgb(147 157 255 / 8%) 100%
  );
  border: 0.01rem solid rgb(255 255 255 / 0%);
}

.step-header {
  padding: 0.15rem;
  color: #fff;
  font-weight: 600;
  text-align: center;

  // border-bottom: 1px solid;
  // border-image-slice: 1;
  // border-image-source: linear-gradient(
  //   to right,
  //   transparent 0%,
  //   rgb(255 255 255 / 50%) 15%,
  //   rgb(255 255 255 / 50%) 85%,
  //   transparent 100%
  // );
}

.step-body {
  padding: 0.1rem 0;
}

.step-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.2rem;
  border-bottom: 1px solid;
  border-image-slice: 1;
  border-image-source: linear-gradient(
    to right,
    transparent 0%,
    rgb(255 255 255 / 50%) 15%,
    rgb(255 255 255 / 50%) 85%,
    transparent 100%
  );

  &:last-child {
    border-bottom: none;
  }
}

.row-label {
  display: flex;
  align-items: center;
  gap: 0.1rem;
  color: #fff;
  font-size: 0.14rem;
}

.row-value {
  color: #fff;
  font-size: 0.14rem;
  font-weight: 500;
  text-align: right;

  .price-main {
    color: #3b82f6;
    font-weight: 600;
  }

  .price-original {
    text-decoration: line-through;
    color: #8297c0;
    font-size: 0.12rem;
    margin-left: 0.08rem;
  }
}
</style>
