<template>
  <div class="trading-conditions">
    <template v-if="visibleSections.length">
      <div v-for="(section, index) in visibleSections" :key="index" class="condition-section">
        <div class="section-title">
          <h3>{{ section.title }}</h3>
          <van-icon name="question-o" color="#8f959e" />
        </div>

        <div class="section-list">
          <div v-for="(item, itemIndex) in section.items" :key="itemIndex" class="condition-item">
            <div class="left-part">
              <div class="step-label">STEP {{ item?.step?.toString().padStart(2, '0') }}</div>
              <div class="title">{{ item?.title }}</div>
            </div>
            <div class="right-part">
              <template v-if="item?.price !== undefined">
                <div class="price-wrapper">
                  <div class="price">
                    <span class="original">${{ item.price }}</span>
                    <span class="discount">${{ item.discountPrice }}</span>
                  </div>
                  <div v-if="item.tag" class="tag">{{ item.tag }}</div>
                </div>
              </template>
              <div v-else-if="item?.tag" class="tag">{{ item.tag }}</div>
              <div v-else class="value">{{ item?.value }}</div>
            </div>
          </div>
        </div>
      </div>
    </template>

    <div class="show-more" @click="toggleExpand">
      <div class="text">
        {{ expanded ? TEXTS.ACCOUNT.SHOW_LESS : TEXTS.ACCOUNT.SHOW_ALL }}
        <img :src="iconZhankai" :class="{ expanded }" alt="expand" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { TEXTS } from '@/constants/texts'
import iconZhankai from '@/assets/images/icon_zhankai@2x.png'

const props = defineProps({
  sections: {
    type: Array,
    required: true,
    default: () => []
  }
})

const expanded = ref(false)

const visibleSections = computed(() => {
  if (!props.sections?.length) {
    return []
  }

  return props.sections.map(section => {
    if (!section?.items?.length) {
      return {
        ...section,
        items: []
      }
    }
    return {
      ...section,
      items: expanded.value ? section.items : [section.items[0]]
    }
  })
})

const toggleExpand = () => {
  expanded.value = !expanded.value
}
</script>

<style lang="scss" scoped>
.trading-conditions {
  .condition-section {
    margin-bottom: 25px;
    padding: 0 4px;

    .section-title {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 12px;
      padding: 0 12px;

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
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 10px;

        .left-part,
        .right-part {
          flex: 1;
          display: flex;
          align-items: center;
          background: rgb(255 252 252 / 8%);
          border-radius: 24px;
          border: 1px solid #bbb;
          padding: 8px 16px;
          min-width: 0;
        }

        .left-part {
          justify-content: center;
          flex-direction: column;
          text-align: center;

          .step-label {
            margin-bottom: 5px;
            font-size: 14px;
            color: #fff;
            line-height: 16px;
            text-align: right;
            font-style: normal;
          }

          .title {
            font-size: 14px;
            color: #fff;
            line-height: 16px;
          }
        }

        .right-part {
          justify-content: center;
          align-items: center;

          .price-wrapper {
            text-align: right;

            .price {
              display: flex;
              justify-content: center;
              align-items: center;
              gap: 8px;
              margin-bottom: 4px;

              .original {
                font-weight: normal;
                font-size: 16px;
                color: #ddd;
                line-height: 18px;
                text-decoration: line-through;
              }

              .discount {
                font-weight: bold;
                font-size: 16px;
                color: #f26443;
                line-height: 18px;
              }
            }

            .tag {
              font-size: 12px;
              color: #f26443;
              line-height: 14px;
              text-align: center;
            }
          }

          .value {
            font-size: 14px;
            color: #ff6b35;
            font-weight: bold;
          }

          .tag:only-child {
            font-size: 12px;
            color: #ff6b35;
            white-space: nowrap;
          }
        }

        &:last-child {
          margin-bottom: 0;
        }
      }
    }
  }

  .show-more {
    position: relative;
    padding-top: -15px;
    font-size: 16px;
    color: #f26443;
    line-height: 18px;
    cursor: pointer;
    text-align: center;

    &::before,
    &::after {
      content: '';
      position: absolute;
      top: 50%;
      width: 84px;
      height: 1px;
      border-top: 1px dashed #fff;
      background-repeat: repeat-x;
      background-size: 8px 1px; // 控制虚线的间隔
    }

    &::before {
      right: 68%;
    }

    &::after {
      left: 68%;
    }

    .text {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      position: relative;
      z-index: 1;

      img {
        width: 16px;
        height: 16px;
        transition: transform 0.3s ease;

        &.expanded {
          transform: rotate(180deg);
        }
      }
    }
  }
}
</style>
