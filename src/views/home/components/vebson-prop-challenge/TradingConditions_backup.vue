<template>
  <div class="trading-conditions">
    <div class="condition-section">
      <div class="section-title">
        <h3>{{ sections[0].title }}</h3>
        <van-icon name="question-o" color="#8f959e" />
      </div>

      <div class="section-list">
        <div
          v-for="(item, itemIndex) in sections[0].items"
          :key="itemIndex"
          class="condition-item"
          :class="{ active: itemIndex === 0 }"
        >
          <div class="left-part">
            <div class="step-label">STEP {{ item.step.toString().padStart(2, '0') }}</div>
            <div class="title">{{ item.title }}</div>
          </div>
          <div class="right-part">
            <template v-if="item.price !== undefined">
              <div class="price" v-if="item.discountPrice">
                <div class="original">${{ item.price }}</div>
                <div class="discount">${{ item.discountPrice }}</div>
              </div>
            </template>
            <div class="tag" v-if="item.tag">{{ item.tag }}</div>
          </div>
        </div>
      </div>
    </div>

    <template v-if="expanded">
      <div v-for="(section, index) in sections.slice(1)" :key="index" class="condition-section">
        <div class="section-title">
          <h3>{{ section.title }}</h3>
          <van-icon name="question-o" color="#8f959e" />
        </div>

        <div class="section-list">
          <div v-for="(item, itemIndex) in section.items" :key="itemIndex" class="condition-item">
            <div class="left-part">
              <div class="step-label">STEP {{ item.step.toString().padStart(2, '0') }}</div>
              <div class="title">{{ item.title }}</div>
            </div>
            <div class="right-part">
              <div class="value">{{ item.value }}</div>
            </div>
          </div>
        </div>
      </div>
    </template>

    <div class="show-more" @click="toggleExpand">
      {{ expanded ? TEXTS.ACCOUNT.SHOW_LESS : TEXTS.ACCOUNT.SHOW_ALL }}
      <van-icon :name="expanded ? 'arrow-up' : 'arrow-down'" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { TEXTS } from '@/constants/texts'

const props = defineProps({
  sections: {
    type: Array,
    required: true
  }
})

const expanded = ref(false)

const toggleExpand = () => {
  expanded.value = !expanded.value
}
</script>

<style lang="scss" scoped>
.trading-conditions {
  .condition-section {
    margin-bottom: 20px;

    .section-title {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 12px;
      padding: 0 4px;

      h3 {
        font-size: 14px;
        font-weight: bold;
        color: #ff6b35;
        margin: 0;
      }
    }

    .section-list {
      .condition-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        background: rgb(3 36 42 / 80%);
        border-radius: 24px;
        padding: 12px 16px;
        margin-bottom: 8px;
        min-height: 48px;

        .left-part {
          display: flex;
          flex-direction: column;
          gap: 4px;

          .step-label {
            font-size: 10px;
            color: #8f959e;
          }

          .title {
            font-size: 12px;
            color: #fff;
          }
        }

        .right-part {
          text-align: right;

          .price {
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            gap: 2px;

            .original {
              font-size: 12px;
              color: #8f959e;
              text-decoration: line-through;
            }

            .discount {
              font-size: 14px;
              color: #ff6b35;
              font-weight: bold;
            }
          }

          .value {
            font-size: 14px;
            color: #ff6b35;
            font-weight: bold;
          }

          .tag {
            font-size: 12px;
            color: #ff6b35;
          }
        }
      }
    }
  }

  .show-more {
    position: relative;
    text-align: center;
    color: #ff6b35;
    font-size: 12px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    margin-top: 12px;
    padding-top: 12px;

    &::before,
    &::after {
      content: '';
      position: absolute;
      top: 0;
      width: 84px;
      height: 1px;
      background: #ff6b35;
      opacity: 0.3;
    }

    &::before {
      left: 50%;
      transform: translateX(-50%);
    }

    &::after {
      right: 50%;
      transform: translateX(50%);
    }

    .van-icon {
      font-size: 12px;
    }
  }
}
</style>
