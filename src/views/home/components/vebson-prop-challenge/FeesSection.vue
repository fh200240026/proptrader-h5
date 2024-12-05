<template>
  <div class="fees-section">
    <div class="section-title">
      <h3>{{ TEXTS.ACCOUNT.FEES }}</h3>
      <van-icon name="question-o" color="#8f959e" />
    </div>

    <div class="fees-list" :class="{ expanded }">
      <div
        v-for="(fee, index) in visibleFees"
        :key="index"
        class="fee-item"
        :class="{ active: index === 0 }"
      >
        <div class="step">STEP {{ fee.step.toString().padStart(2, '0') }}</div>
        <div class="content">
          <div class="title">{{ fee.title }}</div>
          <div v-if="fee.price !== undefined" class="price">
            <template v-if="fee.discountPrice">
              <span class="original">${{ fee.price }}</span>
              <span class="discount">${{ fee.discountPrice }}</span>
            </template>
            <template v-else>${{ fee.price }}</template>
          </div>
          <div v-if="fee.tag" class="tag">{{ fee.tag }}</div>
        </div>
      </div>
    </div>

    <div class="show-more" @click="toggleExpand">
      {{ expanded ? TEXTS.ACCOUNT.SHOW_LESS : TEXTS.ACCOUNT.SHOW_ALL }}
      <van-icon :name="expanded ? 'arrow-up' : 'arrow-down'" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { TEXTS } from '@/constants/texts'

const props = defineProps({
  fees: {
    type: Array,
    required: true
  }
})

const expanded = ref(false)
const visibleFees = computed(() => (expanded.value ? props.fees : [props.fees[0]]))

const toggleExpand = () => {
  expanded.value = !expanded.value
}
</script>

<style lang="scss" scoped>
.fees-section {
  .section-title {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 16px;

    h3 {
      font-size: 16px;
      font-weight: bold;
      color: #fff;
      margin: 0;
    }
  }

  .fees-list {
    .fee-item {
      display: flex;
      align-items: center;
      gap: 12px;
      background: rgb(255 252 252 / 8%);
      border-radius: 24px;
      padding: 16px;
      margin-bottom: 12px;

      &.active {
        background: #fff;
      }

      .step {
        font-size: 12px;
        color: #8f959e;
      }

      .content {
        flex: 1;

        .title {
          font-size: 14px;
          font-weight: bold;
          color: #03242a;
          margin-bottom: 4px;
        }

        .price {
          .original {
            color: #8f959e;
            text-decoration: line-through;
            margin-right: 8px;
          }

          .discount {
            color: #ff6b35;
            font-weight: bold;
          }
        }

        .tag {
          display: inline-block;
          padding: 2px 8px;
          background: #ff6b35;
          border-radius: 12px;
          color: #fff;
          font-size: 12px;
          margin-top: 4px;
        }
      }
    }
  }

  .show-more {
    text-align: center;
    color: #8f959e;
    font-size: 14px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
  }
}
</style>
