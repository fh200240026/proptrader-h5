<template>
  <div class="faq-card">
    <div class="header">{{ data.faqType }}</div>
    <div :class="['content', { 'overflow-auto': props.isOverflow }]">
      <div
        v-for="item in data.list"
        :class="{ active: item.question === props.active }"
        class="faq-item"
        @click="
          emits('change', {
            faqType: data.faqType,
            ...item
          })
        "
      >
        {{ item.question }}
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  data: {
    type: Object,
    default: () => {}
  },
  active: {
    type: String,
    default: ''
  },
  isOverflow: {
    type: Boolean,
    default: false
  }
})

const emits = defineEmits(['change'])
</script>

<style lang="scss" scoped>
.faq-card {
  width: 450px;
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  .header {
    height: 60px;
    color: #fff;
    background-color: #064854;
    font-size: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .content {
    padding: 20px 0;
    background-color: #fff;
    flex: 1;
    &.overflow-auto {
      max-height: 440px;
      overflow-y: auto;
    }
    .faq-item {
      font-size: 16px;
      font-weight: 500;
      height: 80px;
      padding: 0 32px 0 60px;
      display: flex;
      align-items: center;
      position: relative;
      cursor: pointer;
      &::before {
        content: '';
        position: absolute;
        left: 32px;
        top: 50%;
        transform: translateY(-50%);
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background-color: $primary-color;
      }
      &::after {
        content: '';
        width: calc(100% - 64px);
        height: 0px;
        position: absolute;
        left: 32px;
        bottom: 0;
        border-bottom: 1px solid #f2f2f2;
      }
      &:hover {
        color: $primary-color;
      }
      &.active {
        background: rgba(226, 87, 40, 0.2);
        color: $primary-color;
        &::after {
          display: none;
        }
      }
    }
  }
}
</style>
