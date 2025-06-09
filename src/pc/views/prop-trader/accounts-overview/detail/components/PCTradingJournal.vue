<template>
  <div class="pc-trading-journal">
    <div class="card-header">
      <h3 class="title">{{ t('ACCOUNT_DETAIL.TRADING_JOURNAL.TITLE') }}</h3>
      <el-tooltip
        :content="t('ACCOUNT_DETAIL.TRADING_JOURNAL.INFO_MESSAGE')"
        placement="top"
        effect="dark"
      >
        <el-icon class="info-icon"><InfoFilled /></el-icon>
      </el-tooltip>
    </div>

    <div class="filter-controls">
      <el-select
        v-model="sortBy"
        :placeholder="t('ACCOUNT_DETAIL.TRADING_JOURNAL.SORT.PLACEHOLDER')"
        class="sort-select"
        @change="handleSortChange"
      >
        <el-option
          v-for="option in TRADING_JOURNAL_SORT_OPTIONS"
          :key="option.value"
          :label="option.label"
          :value="option.value"
        />
      </el-select>
      <el-button text bg :icon="Sort" />
      <el-input v-model="searchType" placeholder="Search Type" class="search-input" />
      <el-button @click="handleReset">{{ t('COMMON.RESET') }}</el-button>
      <el-button type="primary" class="submit-btn" @click="handleSubmit">{{
        t('COMMON.SUBMIT')
      }}</el-button>
    </div>

    <div class="journal-table" v-loading="loading">
      <el-table :data="trades" style="width: 100%">
        <template #empty>
          <el-empty :description="t('COMMON.NO_DATA')" />
        </template>
        <el-table-column type="index" label="Serial Number" width="120" />
        <el-table-column prop="ticket" label="Ticket" min-width="100" />
        <el-table-column prop="openTime" label="Open" min-width="160" />
        <el-table-column label="Type" min-width="100" align="center">
          <template #default="scope">
            <div class="trade-type" :class="getTradeTypeClass(scope.row.type)">
              {{ scope.row.type }}
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="volume" label="Volume" align="center" width="90">
          <template #default="scope">
            {{ Number(scope.row.volume).toFixed(2) }}
          </template>
        </el-table-column>
        <el-table-column prop="symbol" label="Symbol" min-width="100" />
        <el-table-column prop="openPrice" label="Open Price" align="right" width="110">
          <template #default="scope">
            {{ Number(scope.row.openPrice).toFixed(5) }}
          </template>
        </el-table-column>
        <el-table-column prop="tp" label="TP" align="right" width="110" />
        <el-table-column prop="sl" label="SL" align="right" width="110" />
        <el-table-column prop="closeTime" label="Close" min-width="160">
          <template #default="scope">
            {{ scope.row.closed ? scope.row.closeTime : '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="closePrice" label="Close Price" align="right" width="110">
          <template #default="scope">
            {{ scope.row.closed ? Number(scope.row.closePrice).toFixed(5) : '-' }}
          </template>
        </el-table-column>
        <el-table-column label="Profit" align="right" width="110">
          <template #default="scope">
            <span
              :class="{
                negative: Number(scope.row.profit) < 0,
                positive: Number(scope.row.profit) > 0
              }"
            >
              {{
                scope.row.closed
                  ? (scope.row.profit > 0 ? '+' : '') + '$' + Number(scope.row.profit).toFixed(2)
                  : '-'
              }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="Duration" align="center" width="120">
          <template #default="scope">
            {{ scope.row.closed ? formatDuration(scope.row.duration) : '-' }}
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { InfoFilled, Sort } from '@element-plus/icons-vue'
import { getTradingJournalSortOptions } from '@/constants/enums'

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

const emit = defineEmits(['sort-change', 'filter-change'])

// 排序相关
const TRADING_JOURNAL_SORT_OPTIONS = getTradingJournalSortOptions()
const sortBy = ref(TRADING_JOURNAL_SORT_OPTIONS[0].value)
const searchType = ref('')

// 处理排序变更
const handleSortChange = value => {
  const option = TRADING_JOURNAL_SORT_OPTIONS.find(opt => opt.value === value)
  if (option) {
    //
  }
}

const handleReset = () => {
  searchType.value = ''
  sortBy.value = TRADING_JOURNAL_SORT_OPTIONS[0].value
  // emit('filter-change', { sortBy: sortBy.value, search: searchType.value })
}

const handleSubmit = () => {
  // emit('filter-change', { sortBy: sortBy.value, search: searchType.value })
}

// 获取交易类型的样式类名
const getTradeTypeClass = type => {
  if (!type) return 'other'

  const lowerType = type.toLowerCase()
  if (lowerType.includes('buy')) return 'buy'
  if (lowerType.includes('sell')) return 'sell'
  return 'other'
}

// 格式化持续时间显示
const formatDuration = duration => {
  if (!duration) return ''
  const parts = duration.split(':')
  if (parts.length !== 3) return duration

  const hours = parseInt(parts[0], 10)
  const days = Math.floor(hours / 24)
  const remainingHours = hours % 24

  if (days > 0) {
    return `${days}d ${remainingHours}h`
  } else {
    return `${remainingHours}h ${parts[1]}m`
  }
}
</script>

<style lang="scss" scoped>
.pc-trading-journal {
  width: 100%;
  padding: 20px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 2px 12px 0 rgb(0 0 0 / 10%);

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;

    .title {
      margin: 0;
      color: #303133;
      font-size: 18px;
      font-weight: 600;
    }

    .info-icon {
      color: #c0c4cc;
      font-size: 18px;
      cursor: pointer;
      transition: color 0.3s ease;

      &:hover {
        color: #409eff;
      }
    }
  }

  .filter-controls {
    display: flex;
    gap: 12px;
    margin-bottom: 20px;
    padding: 16px;
    border: 1px solid #ebeef5;
    border-radius: 8px;

    .sort-select {
      width: 200px;
    }

    .search-input {
      flex: 1;
    }

    .submit-btn {
      background-color: #f56c23;
      border-color: #f56c23;

      &:hover {
        background-color: #f7894b;
        border-color: #f7894b;
      }
    }
  }

  .journal-table {
    min-height: 200px;

    :deep(.el-table) {
      --el-table-header-bg-color: #f5f7fa;
      --el-table-border-color: #ebeef5;
      --el-table-bg-color: #fff;
      --el-table-tr-bg-color: #fff;
      --el-table-row-hover-bg-color: #f5f7fa;

      &::before {
        display: none;
      }

      .el-table__header th {
        color: #909399;
        font-weight: 600;
        background-color: #f5f7fa;
      }

      .el-table__body td {
        color: #606266;
        border-color: #ebeef5;
      }
    }

    .trade-type {
      display: inline-flex;
      justify-content: center;
      align-items: center;
      height: 26px;
      padding: 0 8px;
      font-size: 12px;
      font-weight: 600;
      min-width: 70px;
      border: 1px solid;
      border-radius: 4px;

      // 买入类型
      &.buy {
        color: #409eff;
        background-color: #ecf5ff;
        border-color: #a0cfff;
      }

      // 卖出类型
      &.sell {
        color: #67c23a;
        background-color: #f0f9eb;
        border-color: #b3e19d;
      }

      // 其他类型
      &.other {
        color: #909399;
        background-color: #f4f4f5;
        border-color: #d3d4d6;
      }
    }

    .negative {
      color: #f56c6c;
    }

    .positive {
      color: #67c23a;
    }
  }
}
</style>
