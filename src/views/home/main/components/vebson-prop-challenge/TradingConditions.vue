<template>
  <div class="trading-conditions">
    <template v-if="visibleSections.length">
      <div v-for="(section, index) in visibleSections" :key="index" class="condition-section">
        <div class="section-title">
          <h3>{{ section.title }}</h3>
          <img
            class="icon-detail"
            src="@/assets/images/icon_xiangqing@2x.png"
            :class="{ disabled: showInfoLoading }"
            @click="showInfoDialog(section)"
          />
        </div>

        <div v-if="section.items" class="section-list">
          <div v-for="(item, itemIndex) in section.items" :key="itemIndex" class="condition-item">
            <div class="left-part">
              <div class="step-label">STEP {{ item.step }}</div>
              <div class="title">{{ item.title }}</div>
            </div>
            <div class="right-part">
              <template v-if="item.type === 'fees'">
                <div class="price-wrapper">
                  <div class="price">
                    <span v-if="item.originalPrice" class="original"
                      >${{ item.originalPrice }}</span
                    >
                    <span class="value">{{ item.value }}</span>
                  </div>
                  <div v-if="item.tag" class="tag">{{ item.tag }}</div>
                </div>
              </template>
              <template v-else>
                <div class="value">{{ item.value }}</div>
                <div v-if="item.days" class="days">{{ item.days }}</div>
              </template>
            </div>
          </div>
        </div>
      </div>
    </template>

    <div
      v-if="sections.length > 1"
      class="show-more"
      :class="{ disabled: toggleExpandLoading }"
      @click="toggleExpand"
    >
      <div class="text">
        {{ expanded ? t('ACCOUNT.SHOW_LESS') : t('ACCOUNT.SHOW_ALL') }}
        <img :src="iconZhankai" :class="{ expanded }" alt="expand" />
      </div>
    </div>

    <info-dialog
      v-model="dialogVisible"
      :title="currentSection?.title"
      :message="currentSection?.message"
      :type="dialogConfig.type"
      :height="dialogConfig.height"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import iconZhankai from '@/assets/images/icon_zhankai@2x.png'
import InfoDialog from '@/components/common/InfoDialog.vue'

const { t } = useI18n()

const props = defineProps({
  sections: {
    type: Array,
    required: true,
    default: () => []
  }
})

const expanded = ref(false)
const dialogVisible = ref(false)
const currentSection = ref(null)
const showInfoLoading = ref(false)
const toggleExpandLoading = ref(false)

const visibleSections = computed(() => {
  if (!props.sections?.length) {
    return []
  }
  return expanded.value ? props.sections : [props.sections[0]]
})

const toggleExpand = async () => {
  if (toggleExpandLoading.value) return

  try {
    toggleExpandLoading.value = true
    expanded.value = !expanded.value
  } finally {
    toggleExpandLoading.value = false
  }
}

const DIALOG_CONFIG = {
  fees: {
    type: 'short',
    height: 160
  },
  profitTarget: {
    type: 'long',
    height: 400
  },
  maxDailyLoss: {
    type: 'long',
    height: 500
  },
  maxTotalLoss: {
    type: 'long',
    height: 500
  },
  minTradingDays: {
    type: 'long',
    height: 300
  },
  tradingPeriod: {
    type: 'long',
    height: 265
  },
  default: {
    type: 'long',
    height: 200
  }
}

const dialogConfig = computed(() => {
  if (!currentSection.value) return DIALOG_CONFIG.default
  return DIALOG_CONFIG[currentSection.value.type] || DIALOG_CONFIG.default
})

const showInfoDialog = async section => {
  if (showInfoLoading.value) return

  try {
    showInfoLoading.value = true
    const dialogContent = t('TRADING_CONDITIONS_INFO')[section.type] || {
      title: section.title,
      message: section.description
    }

    currentSection.value = {
      ...dialogContent,
      type: section.type
    }
    dialogVisible.value = true
  } finally {
    showInfoLoading.value = false
  }
}
</script>

<style lang="scss" scoped>
.trading-conditions {
  .condition-section {
    margin-bottom: 25px;
    padding: 0 4px;

    .section-title {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 315px;
      margin: 25px 0 10px;
      padding: 9px 10px 9px 20px;
      background-color: $bg-dark-2;
      border-radius: $border-radius-large;

      h3 {
        height: 17px;
        margin: 0;
        color: $primary-color-3;
        font-family: $font-family-bold;
        font-size: $font-size-medium;
        font-weight: normal;
        text-align: right;
        overflow-wrap: break-word;
        white-space: nowrap;
        line-height: 18px;
        margin-top: 3px;
      }

      .icon-detail {
        width: 22px;
        height: 22px;
        cursor: pointer;

        &.disabled {
          opacity: 0.5;
          pointer-events: none;
        }
      }
    }

    .section-list {
      .condition-item {
        display: flex;
        justify-content: space-between;
        align-items: stretch;
        gap: $spacing-small;
        margin-bottom: $spacing-small;

        .left-part,
        .right-part {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          flex: 1;
          height: auto;
          padding: 8px 16px;
          background: rgb(255 255 255 / 8%);
          border-radius: $border-radius-large;
          min-width: 0;
        }

        .left-part {
          border: 1px solid $text-gray-1;
          line-height: 16px;

          .step-label {
            color: $text-white-0;
            font-size: $font-size-small;
            margin-bottom: 4px;
          }

          .title {
            color: $text-white-0;
            font-size: $font-size-small;
            text-align: center;
          }
        }

        .right-part {
          width: 315px;
          background: #1d444c;
          border-radius: $border-radius-large;
          border: 1px solid $primary-color-2;

          .price-wrapper {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;

            .price {
              display: flex;
              justify-content: center;
              align-items: center;
              gap: 8px;

              .original {
                color: $text-gray-1;
                font-family: $font-family-bold;
                font-size: $font-size-small;
                text-decoration: line-through;
              }

              .value {
                color: $primary-color-2;
                font-family: $font-family-bold;
                font-size: $font-size-small;

                &.profit {
                  color: $primary-color-3;
                }
              }
            }

            .tag {
              color: $primary-color-3;
              font-size: $font-size-xsmall;
              text-wrap: nowrap;
            }
          }

          .value {
            color: $primary-color-2;
            font-family: $font-family-bold;
            font-size: $font-size-small;
          }

          .days {
            color: $text-gray-1;
            font-family: $font-family-bold;
            font-size: $font-size-xsmall;
            margin-top: 2px;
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
    color: $primary-color-3;
    font-family: $font-family-bold;
    font-size: $font-size-medium;
    text-align: center;
    padding-top: -15px;
    line-height: 18px;
    cursor: pointer;

    &::before,
    &::after {
      content: '';
      position: absolute;
      top: 50%;
      width: 84px;
      height: 1px;
      border-top: 1px dashed rgb(255 255 255 / 20%);
      background-repeat: repeat-x;
      background-size: 8px 1px;
    }

    &::before {
      right: 68%;
    }

    &::after {
      left: 68%;
    }

    .text {
      position: relative;
      z-index: 1;
      display: inline-flex;
      align-items: center;
      gap: 4px;

      img {
        width: 16px;
        height: 16px;
        transition: transform 0.3s ease;

        &.expanded {
          transform: rotate(180deg);
        }
      }
    }

    &.disabled {
      opacity: 0.5;
      pointer-events: none;
    }
  }
}
</style>
