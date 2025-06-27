<template>
  <div class="trading-journal" v-pseudo-class:before="'gradient-bg-header'">
    <div class="journal-header">
      <h3 class="title">
        {{ t('ACCOUNT_DETAIL.TRADING_JOURNAL.TITLE') }}
      </h3>
      <img src="@/assets/images/icon_xiangqing@2x.png" class="info-icon" @click="handleInfoClick" />
    </div>

    <!-- 搜索和排序区域 -->
    <div class="search-area">
      <div class="search-container">
        <div class="input-wrapper">
          <van-field
            v-model="searchText"
            :placeholder="t('ACCOUNT_DETAIL.TRADING_JOURNAL.SEARCH.PLACEHOLDER')"
            clearable
            class="search-field"
            @keypress.enter="handleSearch"
          />
        </div>
        <div class="search-icon-wrapper" @click="handleSearch">
          <img src="@/assets/images/icon_search@2x.png" class="search-icon" />
        </div>
      </div>
      <div class="sort-select">
        <van-field
          v-model="currentSortLabel"
          :placeholder="t('ACCOUNT_DETAIL.TRADING_JOURNAL.SORT.PLACEHOLDER')"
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
        v-pseudo-class:before="'gradient-border-3_1'"
      >
        <!-- 交易基本信息 -->
        <div class="trade-header">
          <div class="trade-info">
            <span class="ticket">
              <span class="label">{{ t('ACCOUNT_DETAIL.TRADING_JOURNAL.LABELS.TICKET') }}:</span>
              <span class="value">{{ trade.ticket }}</span>
            </span>
            <span class="trade-type" :class="getTradeTypeClass(trade.type)">
              {{ trade.type }}
            </span>
          </div>
        </div>
        <div class="trade-time">
          <span class="label">{{ t('ACCOUNT_DETAIL.TRADING_JOURNAL.LABELS.OPEN') }}:</span>
          <span class="value">{{ trade.openTime }}</span>
        </div>

        <!-- 交易详细信息 -->
        <div class="trade-details">
          <!-- 表头 -->
          <div class="table-header">
            <div class="col volume">
              {{ t('ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.VOLUME') }}
            </div>
            <div class="col symbol">
              {{ t('ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.SYMBOL') }}
            </div>
            <div class="col open-price">
              {{ t('ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.OPEN_PRICE') }}
            </div>
            <div class="col tp">{{ t('ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.TP') }}</div>
            <div class="col sl">{{ t('ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.SL') }}</div>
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
            <span class="label">{{ t('ACCOUNT_DETAIL.TRADING_JOURNAL.LABELS.CLOSE') }}:</span>
            <span class="value">{{ trade.closeTime || '-' }}</span>
          </div>

          <div class="trade-details">
            <div class="table-header">
              <div class="col close-price">
                {{ t('ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.CLOSE_PRICE') }}
              </div>
              <div class="col profit">
                {{ t('ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.PROFIT') }}
              </div>
              <div class="col duration">
                {{ t('ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.DURATION') }}
              </div>
            </div>
            <div class="result-row">
              <div class="result-item close-price">
                <span class="value">{{
                  trade.closePrice ? Number(trade.closePrice).toFixed(5) : '-'
                }}</span>
              </div>
              <div class="result-item profit">
                <span
                  v-if="trade.profit !== null && trade.profit !== undefined"
                  class="value"
                  :class="{
                    negative: Number(trade.profit) < 0,
                    positive: Number(trade.profit) > 0
                  }"
                  >{{ (trade.profit > 0 ? '+' : '') + Number(trade.profit).toFixed(2) }}</span
                >
                <span v-else class="value">-</span>
              </div>
              <div class="result-item duration">
                <span class="value">{{ formatDuration(trade.duration) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 排序选择器 -->
    <bottom-action-sheet
      v-model="showSortPicker"
      :title="t('ACCOUNT_DETAIL.TRADING_JOURNAL.SORT.TITLE')"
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
import { useI18n } from 'vue-i18n'
import { getTradingJournalSortOptions } from '@/constants/enums'
import BottomActionSheet from '@/components/common/BottomActionSheet.vue'
import InfoDialog from '@/components/common/InfoDialog.vue'

const { t } = useI18n()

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

const emit = defineEmits(['sort-change', 'search'])
const searchText = ref('')
const sortBy = ref(0) // 默认使用 OPEN_TIME_ASC
const showSortPicker = ref(false)
const TRADING_JOURNAL_SORT_OPTIONS = getTradingJournalSortOptions()
// 计算当前选中的排序选项的显示文本
const currentSortLabel = computed(() => {
  const option = TRADING_JOURNAL_SORT_OPTIONS.find(opt => opt.value === sortBy.value)
  return option ? option.label : TRADING_JOURNAL_SORT_OPTIONS[0].label
})

// 处理搜索
const handleSearch = () => {
  emit('search', searchText.value)
}

// 处理排序确认
const handleSortConfirm = option => {
  sortBy.value = option.value
  emit('sort-change', option)
}

// 定义弹窗配置
const DIALOG_CONFIG = {
  [TRADING_JOURNAL_SORT_OPTIONS[0].label]: {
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
    title: t('ACCOUNT_DETAIL.TRADING_JOURNAL.TITLE'),
    message: t('ACCOUNT_DETAIL.TRADING_JOURNAL.INFO_MESSAGE')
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

// 格式化持续时间显示
const formatDuration = duration => {
  // 处理数字类型的秒数（接口返回的格式）
  if (typeof duration === 'number') {
    if (duration <= 0) return '-'

    const totalSeconds = Math.floor(duration)
    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60

    if (hours > 0) {
      // 超过1小时显示为 XhYm 格式
      return `${hours}h${minutes}m`
    } else if (minutes > 0) {
      // 超过1分钟显示为 XmYs 格式
      return `${minutes}m${seconds}s`
    } else {
      // 不到1分钟显示为 Xs 格式
      return `${seconds}s`
    }
  }

  // 兼容原来的字符串格式（如果还有的话）
  if (typeof duration === 'string' && duration.includes(':')) {
    const parts = duration.split(':')
    if (parts.length !== 3) return duration

    const hours = parseInt(parts[0], 10)
    const minutes = parseInt(parts[1], 10)
    const seconds = parseInt(parts[2], 10)

    if (hours > 0) {
      return `${hours}h${minutes}m`
    } else if (minutes > 0) {
      return `${minutes}m${seconds}s`
    } else {
      return `${seconds}s`
    }
  }

  // 其他情况返回 -
  return '-'
}
</script>

<style lang="scss" scoped>
.trading-journal {
  width: 335px;
  padding: 20px 10px 16px;
  background: rgb(255 255 255 / 6%);
  border-radius: 12px;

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
        background: rgb(255 255 255 / 5%);
        border-radius: 10px;

        :deep(.van-field) {
          height: 40px;
          padding: 5px 12px;
          background: transparent;
          border: 1px solid rgb(255 255 255 / 65%);
          border-radius: 10px;

          .van-field__body {
            height: 100%;
          }

          .van-field__control {
            height: 100%;
            color: $text-white-0;
            line-height: 28px;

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
        width: 40px;
        height: 40px;
        background: rgb(255 255 255 / 5%);
        border: 1px solid rgb(255 255 255 / 65%);
        border-radius: 10px;
        cursor: pointer;

        .search-icon {
          width: 16px;
          height: 16px;
        }
      }
    }

    .sort-select {
      background: rgb(255 255 255 / 5%);

      :deep(.van-field) {
        height: 40px;
        background: transparent;
        border: 1px solid rgb(255 255 255 / 65%);
        border-radius: 10px;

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
      border-radius: 24px;
    }

    .trade-card {
      position: relative;
      margin-bottom: 25px;
      padding: 16px 16px 0;

      // background: linear-gradient(90deg, rgb(36 123 132 / 40%) 0%, rgb(3 36 42 / 0%) 100%);
      border-radius: 12px;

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
          height: 40px;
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

              &.positive {
                color: $success-color;
              }
            }
          }
        }
      }

      .trade-result {
        padding-top: 12px;
        border-top: 1px solid rgb(255 255 255 / 10%);

        .trade-details {
          margin: 0;
        }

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
