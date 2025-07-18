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
  display: flex;
  flex-direction: column;
  width: 450px;

  // border-radius: 16px;
  overflow: hidden;

  .header {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 60px;
    background: rgb(255 255 255 / 11%);
    color: #fff;
    font-size: 20px;
  }

  .content {
    flex: 1;
    padding: 20px 0;
    background: rgb(255 255 255 / 8%);

    &.overflow-auto {
      max-height: 440px;
      overflow-y: auto;
    }

    .faq-item {
      position: relative;
      display: flex;
      align-items: center;
      height: 80px;
      padding: 0 32px 0 60px;
      color: #fff;
      font-size: 16px;
      font-weight: 500;
      cursor: pointer;

      &::before {
        position: absolute;
        top: 50%;
        left: 32px;
        width: 8px;
        height: 8px;
        content: '';
        transform: translateY(-50%);
        border-radius: 50%;
        background-color: #3b76ec;
      }

      &::after {
        position: absolute;
        bottom: 0;
        left: 32px;
        width: calc(100% - 64px);
        height: 0;
        content: '';
        border-bottom: 1px solid rgb(160 191 255 / 20%);
      }

      &:hover {
        color: #a0bfff;
      }

      &.active {
        background: rgb(160 191 255 / 20%);
        color: #a0bfff;

        &::after {
          display: none;
        }
      }
    }
  }
}
</style>
