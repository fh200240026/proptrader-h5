<template>
  <div class="pc-trading-journal">
    <div class="card-header">
      <h3 class="title">{{ t('ACCOUNT_DETAIL.TRADING_JOURNAL.TITLE') }}</h3>
      <el-tooltip
        :content="t('ACCOUNT_DETAIL.TRADING_JOURNAL.INFO_MESSAGE')"
        placement="right"
        effect="light"
      >
        <el-icon class="info-icon"><InfoFilled /></el-icon>
      </el-tooltip>
    </div>
    <div class="card-content">
      <div class="filter-controls">
        <div class="sort-control-group">
          <el-select
            v-model="sortField"
            :placeholder="t('ACCOUNT_DETAIL.TRADING_JOURNAL.SORT.PLACEHOLDER')"
            class="sort-select"
            @change="handleSortChange"
          >
            <el-option
              v-for="option in sortOptions"
              :key="option.value"
              :label="option.label"
              :value="option.value"
            />
          </el-select>
          <el-button text class="sort-direction-btn" @click="toggleSortDirection">
            <img
              :src="isDescSort ? descIcon : ascIcon"
              :alt="isDescSort ? 'Descending' : 'Ascending'"
              class="sort-icon"
            />
          </el-button>
        </div>
        <el-input v-model="searchType" placeholder="" class="search-input" />
        <div class="button-group">
          <el-button @click="handleReset">{{ t('BUTTONS.RESET') }}</el-button>
          <el-button type="primary" class="submit-btn" @click="handleSubmit">{{
            t('BUTTONS.SUBMIT')
          }}</el-button>
        </div>
      </div>

      <div class="journal-table" v-el-loading="{ show: loading }">
        <el-table :data="trades" style="width: 100%">
          <template #empty>
            <el-empty :description="t('COMMON.NO_DATA')" />
          </template>
          <el-table-column
            type="index"
            :label="t('ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.SERIAL_NUMBER')"
            width="160"
          />
          <el-table-column
            prop="ticket"
            :label="t('ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.TICKET')"
            min-width="150"
          />
          <el-table-column
            prop="openTime"
            :label="t('ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.OPEN')"
            min-width="170"
          />
          <el-table-column
            :label="t('ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.TYPE')"
            min-width="100"
            align="center"
          >
            <template #default="scope">
              <div class="trade-type" :class="getTradeTypeClass(scope.row.type)">
                {{ scope.row.type }}
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="volume"
            :label="t('ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.VOLUME')"
            align="right"
            width="90"
          >
            <template #default="scope">
              {{ Number(scope.row.volume).toFixed(2) }}
            </template>
          </el-table-column>
          <el-table-column
            prop="symbol"
            :label="t('ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.SYMBOL')"
            min-width="100"
            align="center"
          />
          <el-table-column
            prop="openPrice"
            :label="t('ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.OPEN_PRICE')"
            align="right"
            width="110"
          >
            <template #default="scope">
              {{ Number(scope.row.openPrice).toFixed(2) }}
            </template>
          </el-table-column>
          <el-table-column
            prop="tp"
            :label="t('ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.TP')"
            align="right"
            width="80"
          />
          <el-table-column
            prop="sl"
            :label="t('ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.SL')"
            align="right"
            width="80"
          />
          <el-table-column
            prop="closeTime"
            :label="t('ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.CLOSE')"
            min-width="170"
          >
            <template #default="scope">
              {{ scope.row.closeTime || '-' }}
            </template>
          </el-table-column>
          <el-table-column
            prop="closePrice"
            :label="t('ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.CLOSE_PRICE')"
            align="right"
            width="110"
          >
            <template #default="scope">
              {{ scope.row.closePrice ? Number(scope.row.closePrice).toFixed(2) : '-' }}
            </template>
          </el-table-column>
          <el-table-column
            :label="t('ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.PROFIT')"
            align="right"
            width="110"
          >
            <template #default="scope">
              <span
                v-if="scope.row.profit !== null && scope.row.profit !== undefined"
                :class="{
                  negative: Number(scope.row.profit) < 0,
                  positive: Number(scope.row.profit) > 0
                }"
              >
                {{ (scope.row.profit > 0 ? '+' : '') + Number(scope.row.profit).toFixed(2) }}
              </span>
              <span v-else>-</span>
            </template>
          </el-table-column>
          <el-table-column
            :label="t('ACCOUNT_DETAIL.TRADING_JOURNAL.TABLE_HEADERS.DURATION')"
            align="right"
            width="120"
          >
            <template #default="scope">
              {{ formatDuration(scope.row.duration) }}
            </template>
          </el-table-column>
        </el-table>

        <!-- 分页控件 -->
        <div class="pagination-container">
          <el-pagination
            v-model:current-page="currentPage"
            :page-size="pageSize"
            :total="totalItems"
            layout="prev, pager, next"
            @current-change="handlePageChange"
            background
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { InfoFilled } from '@element-plus/icons-vue'
import { getTradingJournalSortOptions } from '@/constants/enums'
import { TRADING_JOURNAL_SORT } from '@/constants/enums'
import ascIcon from '@/pc/assets/images/common/asc.png'
import descIcon from '@/pc/assets/images/common/desc.png'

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
  },
  totalItems: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['sort-change', 'filter-change', 'page-change'])

// 排序相关
const TRADING_JOURNAL_SORT_OPTIONS = getTradingJournalSortOptions()
const sortField = ref(TRADING_JOURNAL_SORT.OPEN_TIME_ASC)
const sortBy = ref(TRADING_JOURNAL_SORT.OPEN_TIME_ASC)
const searchType = ref('')
const isDescSort = ref(false)
const currentPage = ref(1)
const pageSize = 10

// 计算当前可用的排序选项（只显示基础选项，不带方向）
const sortOptions = computed(() => {
  // 过滤出基础排序选项，排除带方向的选项
  const options = []
  const usedLabels = new Set()

  TRADING_JOURNAL_SORT_OPTIONS.forEach(option => {
    // 提取基础排序名称（不包含方向）
    const baseLabel = option.label.replace(/↑|↓/g, '').trim()

    // 如果这个基础名称还没有被添加过，则添加
    if (!usedLabels.has(baseLabel)) {
      usedLabels.add(baseLabel)

      // 创建不带方向指示的新选项
      options.push({
        label: baseLabel,
        value: option.value
      })
    }
  })

  return options
})

// 处理排序切换
const handleSortChange = value => {
  // 保存选择的排序字段
  sortField.value = value

  // 确定排序方向
  sortBy.value = isDescSort.value ? getDescendingSortValue(value) : getAscendingSortValue(value)

  emitSortChange()
}

// 反转排序方向
const toggleSortDirection = () => {
  isDescSort.value = !isDescSort.value

  // 根据当前排序字段和新的方向获取正确的排序值
  sortBy.value = isDescSort.value
    ? getDescendingSortValue(sortField.value)
    : getAscendingSortValue(sortField.value)

  emitSortChange()
}

// 获取升序排序值
const getAscendingSortValue = baseValue => {
  switch (baseValue) {
    case TRADING_JOURNAL_SORT.OPEN_TIME_ASC:
    case TRADING_JOURNAL_SORT.OPEN_TIME_DESC:
      return TRADING_JOURNAL_SORT.OPEN_TIME_ASC
    case TRADING_JOURNAL_SORT.ORDER_TYPE_ASC:
    case TRADING_JOURNAL_SORT.ORDER_TYPE_DESC:
      return TRADING_JOURNAL_SORT.ORDER_TYPE_ASC
    case TRADING_JOURNAL_SORT.VOLUME_ASC:
    case TRADING_JOURNAL_SORT.VOLUME_DESC:
      return TRADING_JOURNAL_SORT.VOLUME_ASC
    case TRADING_JOURNAL_SORT.CLOSE_TIME_ASC:
    case TRADING_JOURNAL_SORT.CLOSE_TIME_DESC:
      return TRADING_JOURNAL_SORT.CLOSE_TIME_ASC
    case TRADING_JOURNAL_SORT.PROFIT_ASC:
    case TRADING_JOURNAL_SORT.PROFIT_DESC:
      return TRADING_JOURNAL_SORT.PROFIT_ASC
    case TRADING_JOURNAL_SORT.DURATION_ASC:
    case TRADING_JOURNAL_SORT.DURATION_DESC:
      return TRADING_JOURNAL_SORT.DURATION_ASC
    default:
      return TRADING_JOURNAL_SORT.OPEN_TIME_ASC
  }
}

// 获取降序排序值
const getDescendingSortValue = baseValue => {
  switch (baseValue) {
    case TRADING_JOURNAL_SORT.OPEN_TIME_ASC:
    case TRADING_JOURNAL_SORT.OPEN_TIME_DESC:
      return TRADING_JOURNAL_SORT.OPEN_TIME_DESC
    case TRADING_JOURNAL_SORT.ORDER_TYPE_ASC:
    case TRADING_JOURNAL_SORT.ORDER_TYPE_DESC:
      return TRADING_JOURNAL_SORT.ORDER_TYPE_DESC
    case TRADING_JOURNAL_SORT.VOLUME_ASC:
    case TRADING_JOURNAL_SORT.VOLUME_DESC:
      return TRADING_JOURNAL_SORT.VOLUME_DESC
    case TRADING_JOURNAL_SORT.CLOSE_TIME_ASC:
    case TRADING_JOURNAL_SORT.CLOSE_TIME_DESC:
      return TRADING_JOURNAL_SORT.CLOSE_TIME_DESC
    case TRADING_JOURNAL_SORT.PROFIT_ASC:
    case TRADING_JOURNAL_SORT.PROFIT_DESC:
      return TRADING_JOURNAL_SORT.PROFIT_DESC
    case TRADING_JOURNAL_SORT.DURATION_ASC:
    case TRADING_JOURNAL_SORT.DURATION_DESC:
      return TRADING_JOURNAL_SORT.DURATION_DESC
    default:
      return TRADING_JOURNAL_SORT.OPEN_TIME_DESC
  }
}

// 提交排序变更
const emitSortChange = () => {
  const sortOption = TRADING_JOURNAL_SORT_OPTIONS.find(opt => opt.value === sortBy.value)
  if (sortOption) {
    emit('sort-change', sortOption)
  }
}

// 监听排序值变化，更新排序方向状态
watch(
  sortBy,
  newValue => {
    // 检查当前值是否为降序选项
    const option = TRADING_JOURNAL_SORT_OPTIONS.find(opt => opt.value === newValue)
    if (option) {
      isDescSort.value = option.label.includes('↓')
    }
  },
  { immediate: true }
)

const handleReset = () => {
  searchType.value = ''
  sortField.value = TRADING_JOURNAL_SORT.OPEN_TIME_ASC
  sortBy.value = TRADING_JOURNAL_SORT.OPEN_TIME_ASC
  isDescSort.value = false
  currentPage.value = 1
  emit('filter-change', { sortBy: sortBy.value, search: searchType.value, page: currentPage.value })
}

const handleSubmit = () => {
  currentPage.value = 1
  emit('filter-change', { sortBy: sortBy.value, search: searchType.value, page: currentPage.value })
}

// 页码变更处理
const handlePageChange = page => {
  currentPage.value = page
  emit('page-change', { page, sortBy: sortBy.value, search: searchType.value })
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
.pc-trading-journal {
  width: 100%;

  .card-header {
    display: flex;
    align-items: center;
    margin-bottom: 8px;
    gap: 8px;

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
        color: $primary-color;
      }
    }
  }

  .card-content {
    padding: 20px;
    border-radius: 0;
    background: #fff;
    box-shadow: 0 2px 12px 0 rgb(0 0 0 / 10%);
  }

  .filter-controls {
    display: flex;
    gap: 12px;
    margin-bottom: 20px;
    padding: 16px 0;

    // border: 1px solid #ebeef5;
    border-radius: 0;

    .sort-control-group {
      display: flex;
      align-items: center;
      border-radius: 4px;
      overflow: hidden;

      .sort-select {
        width: 200px;

        :deep(.el-input) {
          .el-input__wrapper {
            border: none;
            border-radius: 0;
            box-shadow: none;
          }
        }
      }

      .sort-direction-btn {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 40px;
        height: 32px;
        border: none;
        border-left: 1px solid #dcdfe6;
        border-radius: 0;
        background-color: #f5f7fa;
        transition: all 0.3s;

        &:hover {
          background-color: #ebeef5;
        }

        .sort-icon {
          width: 16px;
          height: 16px;
        }
      }
    }

    .search-input {
      width: 200px;
    }

    .button-group {
      display: flex;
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
    position: relative;
    display: flex;
    flex-direction: column;
    min-height: 400px;

    .pagination-container {
      display: flex;
      justify-content: flex-end;
      margin-top: 20px;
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
      border-radius: 0;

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
