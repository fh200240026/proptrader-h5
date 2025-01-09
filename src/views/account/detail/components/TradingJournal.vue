<template>
  <div class="trading-journal" v-pseudo-class:before="'gradient-bg-header'">
    <div class="journal-header">
      <h3 class="title">
        {{ TEXTS.ACCOUNT_DETAIL.TRADING_JOURNAL.TITLE }}
      </h3>
      <img src="@/assets/images/icon_xiangqing@2x.png" class="info-icon" @click="handleInfoClick" />
    </div>

    <!-- 搜索和排序区域 -->
    <div class="search-area">
      <!-- <div class="search-container">
        <div class="input-wrapper">
          <van-field
            v-model="searchText"
            :placeholder="TEXTS.ACCOUNT_DETAIL.TRADING_JOURNAL.SEARCH.PLACEHOLDER"
            clearable
            class="search-field"
          />
        </div>
        <div class="search-icon-wrapper">
          <img src="@/assets/images/icon_search@2x.png" class="search-icon" />
        </div>
      </div> -->
      <div class="sort-select">
        <van-field
          v-model="currentSortLabel"
          :placeholder="TEXTS.ACCOUNT_DETAIL.TRADING_JOURNAL.SORT.PLACEHOLDER"
          readonly
          class="sort-field"
          @click="showSortPicker = true"
        >
          <template #right-icon>
            <img src="@/assets/images/icon_open@2x.png" class="sort-icon" />
          </template>
        </van-field>
      </div>
    </div>

    <!-- 交易记录列表 -->
    <div class="journal-list" v-no-data="!hasTrades">
      <div
        v-for="(trade, index) in trades"
        :key="index"
        class="trade-card"
        v-pseudo-class:before="'gradient-border-1'"
      >
        <!-- 交易基本信息 -->
        <div class="trade-header">
          <div class="trade-info">
            <span class="ticket">
              <span class="label">{{ TEXTS.ACCOUNT_DETAIL.TRADING_JOURNAL.LABELS.TICKET }}:</span>
              <span class="value">{{ trade.ticket }}</span>
            </span>
            <span class="trade-type" :class="getTradeTypeClass(trade.type)">
              {{ trade.type }}
            </span>
          </div>
        </div>
        <div class="trade-time">
          <span class="label">{{ TEXTS.ACCOUNT_DETAIL.TRADING_JOURNAL.LABELS.OPEN }}:</span>
          <span class="value">{{ trade.openTime }}</span>
        </div>

        <!-- 交易详细信息 -->
        <div class="trade-details">
          <!-- 表头 -->
          <div class="table-header">
            <div class="col volume">
              {{ TEXTS.ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.VOLUME }}
            </div>
            <div class="col symbol">
              {{ TEXTS.ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.SYMBOL }}
            </div>
            <div class="col open-price">
              {{ TEXTS.ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.OPEN_PRICE }}
            </div>
            <div class="col tp">{{ TEXTS.ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.TP }}</div>
            <div class="col sl">{{ TEXTS.ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.SL }}</div>
          </div>
          <div class="detail-row">
            <div class="detail-item volume">
              <span class="value">{{ Number(trade.volume).toFixed(2) }}</span>
            </div>
            <div class="detail-item symbol">
              <span class="value">{{ trade.symbol }}</span>
            </div>
            <div class="detail-item open-price">
              <span class="value">{{ Number(trade.openPrice).toFixed(5) }}</span>
            </div>
            <div class="detail-item tp">
              <span class="value">{{ trade.tp }}</span>
            </div>
            <div class="detail-item sl">
              <span class="value">{{ trade.sl }}</span>
            </div>
          </div>
        </div>

        <!-- 交易结果信息 -->
        <div class="trade-result">
          <div class="close-time">
            <span class="label">{{ TEXTS.ACCOUNT_DETAIL.TRADING_JOURNAL.LABELS.CLOSE }}:</span>
            <span class="value">{{ trade.closeTime }}</span>
          </div>
          <!-- 表头 -->
          <div class="table-header">
            <div class="col close-price">
              {{ TEXTS.ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.CLOSE_PRICE }}
            </div>
            <div class="col profit">
              {{ TEXTS.ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.PROFIT }}
            </div>
            <div class="col duration">
              {{ TEXTS.ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.DURATION }}
            </div>
          </div>
          <div class="result-row">
            <div class="result-item close-price">
              <span class="value">{{ Number(trade.closePrice).toFixed(5) }}</span>
            </div>
            <div class="result-item profit">
              <span :class="['value']">${{ Number(trade.profit).toFixed(2) }}</span>
            </div>
            <div class="result-item duration">
              <span class="value">{{ trade.duration }}S</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 排序选择器 -->
    <bottom-action-sheet
      v-model="showSortPicker"
      :title="TEXTS.ACCOUNT_DETAIL.TRADING_JOURNAL.SORT.TITLE"
      :options="TRADING_JOURNAL_SORT_OPTIONS"
      :selected-value="sortBy"
      @select="handleSortConfirm"
    />
  </div>

  <info-dialog
    v-model="dialogVisible"
    :title="currentDialogInfo?.title"
    :message="currentDialogInfo?.message"
    :type="dialogConfig.type"
    :height="dialogConfig.height"
  />
</template>

<script setup>
import { ref, computed } from 'vue'
import { TEXTS } from '@/constants/texts'
import { TRADING_JOURNAL_SORT_OPTIONS } from '@/constants/enums'
import BottomActionSheet from '@/components/common/BottomActionSheet.vue'
import InfoDialog from '@/components/common/InfoDialog.vue'

const props = defineProps({
  trades: {
    type: Array,
    default: () => []
  },
  hasMore: {
    type: Boolean,
    default: true
  },
  loading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['sort-change'])
const searchText = ref('')
const sortBy = ref(0) // 默认使用 OPEN_TIME_ASC
const showSortPicker = ref(false)

// 计算当前选中的排序选项的显示文本
const currentSortLabel = computed(() => {
  const option = TRADING_JOURNAL_SORT_OPTIONS.find(opt => opt.value === sortBy.value)
  return option ? option.label : TEXTS.ACCOUNT_DETAIL.TRADING_JOURNAL.SORT.PLACEHOLDER
})

// 处理排序确认
const handleSortConfirm = option => {
  sortBy.value = option.value
  emit('sort-change', option)
}

// 定义弹窗配置
const DIALOG_CONFIG = {
  [TEXTS.ACCOUNT_DETAIL.TRADING_JOURNAL.TITLE]: {
    type: 'short',
    height: 150
  },
  default: {
    type: 'short',
    height: 150
  }
}

const dialogVisible = ref(false)
const currentDialogInfo = ref(null)

// 根据当前内容类型计算弹窗配置
const dialogConfig = computed(() => {
  if (!currentDialogInfo.value?.title) return DIALOG_CONFIG.default
  return DIALOG_CONFIG[currentDialogInfo.value.title] || DIALOG_CONFIG.default
})

const handleInfoClick = () => {
  dialogVisible.value = true
  currentDialogInfo.value = {
    title: TEXTS.ACCOUNT_DETAIL.TRADING_JOURNAL.TITLE,
    message: TEXTS.ACCOUNT_DETAIL.TRADING_JOURNAL.INFO_MESSAGE
  }
}

// 获取交易类型的样式类名
const getTradeTypeClass = type => {
  if (!type) return 'other'

  const lowerType = type.toLowerCase()
  if (lowerType.includes('buy')) return 'buy'
  if (lowerType.includes('sell')) return 'sell'
  return 'other'
}

// 计算属性：是否有交易记录
const hasTrades = computed(() => props.trades && props.trades.length > 0)
</script>

<style lang="scss" scoped>
.trading-journal {
  width: 335px;
  padding: 20px 10px 16px;
  background: rgb(255 255 255 / 6%);
  border-radius: 30px;

  .journal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 0 0 20px 6px;

    .title {
      margin: 0;
      color: $text-white-0;
      font-family: $font-family-bold;
      font-size: $font-size-large;
    }

    .info-icon {
      width: 20px;
      height: 20px;
      cursor: pointer;
    }
  }

  .search-area {
    margin-bottom: 15px;

    .search-container {
      display: flex;
      gap: 4px;
      margin-bottom: 10px;

      .input-wrapper {
        flex: 1;

        :deep(.van-field) {
          padding: 5px 12px;
          background: transparent;
          border: 1px solid rgb(255 255 255 / 65%);
          border-radius: 15px;

          .van-field__control {
            color: $text-white-0;

            &:autofill,
            &:-webkit-autofill,
            &:-webkit-autofill:hover,
            &:-webkit-autofill:focus,
            &:-webkit-autofill:active {
              -webkit-text-fill-color: $text-white-0 !important;
              box-shadow: 0 0 0 30px transparent inset !important;
              transition: background-color 5000s ease-in-out 0s;
              caret-color: $text-white-0;
              background-color: $bg-white-0;
            }

            &::placeholder {
              color: $text-gray-1;
            }
          }
        }
      }

      .search-icon-wrapper {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 36px;
        height: 36px;
        background: transparent;
        border: 1px solid rgb(255 255 255 / 65%);
        border-radius: 15px;
        cursor: pointer;

        .search-icon {
          width: 16px;
          height: 16px;
        }
      }
    }

    .sort-select {
      :deep(.van-field) {
        height: 40px;
        background: transparent;
        border: 1px solid rgb(255 255 255 / 65%);
        border-radius: 15px;

        .van-field__value {
          line-height: 1;
        }

        .van-field__control {
          color: $text-white-0;

          &::placeholder {
            color: $text-gray-1;
          }
        }

        .sort-icon {
          width: 14px;
          height: 14px;
        }
      }
    }
  }

  .journal-list {
    padding: 0 2px;
    transition: min-height 0.3s ease;

    .loading-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100px;
      background: linear-gradient(90deg, rgb(36 123 132 / 40%) 0%, rgb(3 36 42 / 0%) 100%);
      border-radius: 13px;
    }

    .trade-card {
      position: relative;
      margin-bottom: 10px;
      padding: 16px;
      background: linear-gradient(90deg, rgb(36 123 132 / 40%) 0%, rgb(3 36 42 / 0%) 100%);
      border-radius: 13px;

      &:last-child {
        margin-bottom: 0;
      }

      .trade-header {
        margin-bottom: 8px;

        .trade-info {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          align-items: center;

          .ticket {
            color: $text-white-0;
            font-size: 13px;
            line-height: 15px;

            .label {
              color: $text-gray-4;
              margin-right: 4px;
            }

            .value {
              color: $text-white-0;
              font-family: $font-family-bold;
            }
          }

          .trade-type {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 68px;
            height: 26px;
            font-family: $font-family-bold;
            font-size: 12px;
            border-radius: 4px;
            border: 1px solid;

            // 买入类型
            &.buy,
            &.buy-limit,
            &.buy-stop,
            &.buy-stop-limit {
              color: $primary-color;
              border-color: $primary-color;
            }

            // 卖出类型
            &.sell,
            &.sell-limit,
            &.sell-stop,
            &.sell-stop-limit {
              color: $success-color;
              border-color: $success-color;
            }

            // 其他类型
            &.other {
              color: $text-gray-1;
              border-color: $text-gray-1;
            }
          }
        }
      }

      .trade-time,
      .close-time {
        font-size: 13px;
        line-height: 15px;
        margin-bottom: 12px;

        .label {
          color: $text-gray-4;
          margin-right: 4px;
        }

        .value {
          color: $text-white-0;
          font-family: $font-family-bold;
        }
      }

      .trade-details,
      .trade-result {
        margin: 0 -12px;

        .table-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 30px;
          padding: 0 14px;
          background: $bg-dark-2;
          border-radius: 8px;

          .col {
            flex: 1;
            color: $text-white-0;
            font-size: 13px;
            text-align: center;
            line-height: 15px;

            &.volume,
            &.symbol,
            &.open-price,
            &.tp,
            &.sl,
            &.close-price,
            &.profit,
            &.duration {
              // min-width: 60px;
            }

            &.volume {
              flex: 1.5;
            }

            &.symbol {
              flex: 1.8;
            }

            &.open-price {
              flex: 2.2;
            }

            &.tp {
              flex: 1.5;
            }

            &.sl {
              flex: 1.5;
            }

            &.close-price {
              flex: 1;
            }

            &.profit {
              flex: 1;
            }

            &.duration {
              flex: 1;
            }
          }
        }

        .detail-row,
        .result-row {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 46px;
          padding: 0 14px;

          .detail-item,
          .result-item {
            flex: 1;
            text-align: center;

            &.volume {
              flex: 1.5;
            }

            &.symbol {
              flex: 1.8;
            }

            &.open-price {
              flex: 2.2;
            }

            &.tp {
              flex: 1.5;
            }

            &.sl {
              flex: 1.5;
            }

            &.close-price {
              flex: 1;
            }

            &.profit {
              flex: 1;
            }

            &.duration {
              flex: 1;
            }

            .value {
              color: $text-white-0;
              font-family: $font-family-bold;
              font-size: 13px;
              line-height: 15px;

              &.negative {
                color: $error-color;
              }
            }
          }
        }
      }

      .trade-result {
        padding-top: 12px;
        border-top: 1px solid rgb(255 255 255 / 10%);

        .close-time {
          padding: 0 14px;
          color: $text-gray-4;
          font-size: 12px;
          margin-bottom: 12px;
        }
      }
    }
  }
}
</style>
