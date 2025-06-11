<template>
  <div class="prop-trader-leaderboard-table">
    <div class="table-container">
      <!-- 过滤按钮和日期 -->
      <div class="table-header">
        <div class="filter-buttons">
          <el-button
            v-for="filter in filterOptions"
            :key="filter.value"
            :type="activeAmount === filter.value ? 'primary' : 'default'"
            :class="{ active: activeAmount === filter.value }"
            :disabled="loading"
            @click="handleFilterChange(filter.value)"
            class="filter-btn"
          >
            {{ filter.label }}
          </el-button>
        </div>
        <div class="date-display">
          {{ currentDate }}
        </div>
      </div>

      <!-- 排行榜表格 -->
      <div class="table-wrapper" v-loading="loading">
        <el-table
          :data="leaderboardData"
          :stripe="true"
          class="leaderboard-table"
          header-cell-class-name="table-header-cell"
          cell-class-name="table-cell"
        >
          <el-table-column prop="name" label="Name" min-width="200">
            <template #default="{ row }">
              <div class="name-cell">
                <div class="rank-part">
                  <img
                    v-if="row.ranking <= 3"
                    :src="getRankIcon(row.ranking)"
                    :alt="`Rank ${row.ranking}`"
                    class="rank-icon"
                  />
                  <span v-else class="rank-number">{{ row.ranking }}</span>
                </div>
                <div class="user-info">
                  <img v-if="row.avatar" :src="row.avatar" class="avatar-img" alt="avatar" />
                  <span v-else class="avatar">{{ row.name?.charAt(0) || 'U' }}</span>
                  <span class="name">{{ row.name || '-' }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="profit" label="Profit" min-width="120" align="left">
            <template #default="{ row }">
              <span class="profit-amount">{{ _formatMoney(row.profit) }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="equity" label="Equity" min-width="120" align="left">
            <template #default="{ row }">
              <span class="equity-amount">{{ _formatMoney(row.equity) }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="accountSize" label="Account Size" min-width="140" align="left">
            <template #default="{ row }">
              <span class="account-size">{{ _formatMoney(row.accountSize) }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="gain" label="Gain %" min-width="120" align="left">
            <template #default="{ row }">
              <span :class="['gain-percent', { negative: row.gain < 0 }]">{{
                _formatPercent(row.gain)
              }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="country" label="Country" min-width="140">
            <template #default="{ row }">
              <div class="country-cell">
                <span
                  v-if="row.country?.code"
                  :class="['flag-icon', `flag-icon-${row.country.code.toLowerCase()}`]"
                ></span>
                <span class="country-name">{{
                  row.country?.nameEn || row.country?.code?.toUpperCase() || '-'
                }}</span>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { useAccountPriceStore } from '@/stores/account-price'
import { useLeaderboardStore } from '@/stores/leaderboard'
import { _formatMoney, _formatPercent } from '@/utils'

const { t, locale } = useI18n()

// 导入排名图标素材
const rank1Icon = new URL('@/pc/assets/images/leaderboard/pc-leadboard-rank1.png', import.meta.url)
  .href
const rank2Icon = new URL('@/pc/assets/images/leaderboard/pc-leadboard-rank2.png', import.meta.url)
  .href
const rank3Icon = new URL('@/pc/assets/images/leaderboard/pc-leadboard-rank3.png', import.meta.url)
  .href

const accountPriceStore = useAccountPriceStore()
const leaderboardStore = useLeaderboardStore()

// 从 store 中获取响应式状态
const { leaderboardData, loading, activeAmount } = storeToRefs(leaderboardStore)

// 获取金额选项，包含ALL选项
const filterOptions = computed(() => {
  const amounts =
    accountPriceStore.accountPriceData?.options?.map(option => ({
      label: option.key,
      value: option.key
    })) || []

  return [{ label: 'All', value: 'all' }, ...amounts]
})

// 获取当前日期
const currentDate = computed(() => {
  const date = new Date()
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
})

const handleFilterChange = async value => {
  try {
    await leaderboardStore.setActiveAmount(value)
  } catch (error) {
    console.error('Failed to change filter:', error)
  }
}

const getRankIcon = ranking => {
  const icons = {
    1: rank1Icon,
    2: rank2Icon,
    3: rank3Icon
  }
  return icons[ranking]
}

// 页面加载时获取数据
onMounted(async () => {
  try {
    await accountPriceStore.refreshAccountPriceData()
    await leaderboardStore.fetchLeaderboardData()
  } catch (error) {
    console.error('Failed to load data:', error)
  }
})

defineOptions({
  name: 'PropTraderLeaderboardTable'
})
</script>

<style lang="scss" scoped>
.prop-trader-leaderboard-table {
  .table-container {
    width: 100%;
  }

  .table-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 32px;

    .filter-buttons {
      display: flex;
      gap: 8px;

      .filter-btn {
        height: 44px;
        padding: 10px 20px;
        background: #fff;
        color: #666;
        font-size: 14px;
        font-weight: 600;
        min-width: 80px;
        border: 1px solid #ddd;
        border-radius: 8px;
        transition: all 0.3s ease;

        &:hover:not(:disabled) {
          border-color: #e35728;
          color: #e35728;
        }

        &.active {
          background: #e35728;
          border-color: #e35728;
          color: #fff;
        }

        &:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      }
    }

    .date-display {
      color: #333;
      font-size: 24px;
      font-weight: 600;
      line-height: 1;
    }
  }

  .table-wrapper {
    position: relative;
    background: #fff;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 4px 20px rgb(0 0 0 / 8%);
    min-height: 600px;
  }
}

:deep(.leaderboard-table) {
  .table-header-cell {
    height: 64px;
    padding: 16px 20px;
    background: #f8f9fa !important;
    color: #333 !important;
    font-size: 16px;
    font-weight: 700;
    border-bottom: 1px solid #eee;
  }

  .table-cell {
    height: 72px;
    padding: 16px 20px;
    font-size: 14px;
    font-weight: 500;
    border-bottom: 1px solid #f5f5f5;
  }

  .el-table__row {
    &:hover {
      background-color: #f8f9fa !important;
    }
  }

  .name-cell {
    display: flex;
    align-items: center;
    gap: 16px;

    .rank-part {
      display: flex;
      justify-content: center;
      align-items: center;
      min-width: 40px;

      .rank-icon {
        width: 28px;
        height: 28px;
        object-fit: contain;
      }

      .rank-number {
        color: #666;
        font-size: 16px;
        font-weight: 700;
      }
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 12px;

      .avatar-img {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        object-fit: cover;
      }

      .avatar {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 32px;
        height: 32px;
        background: #e35728;
        color: #fff;
        font-size: 14px;
        font-weight: 600;
        border-radius: 50%;
      }

      .name {
        flex: 1;
        color: #333;
        font-weight: 600;
      }
    }
  }

  .profit-amount,
  .equity-amount,
  .account-size {
    color: #333;
    font-weight: 600;
  }

  .gain-percent {
    color: #22c55e;
    font-weight: 700;

    &.negative {
      color: #ef4444;
    }
  }

  .country-cell {
    display: flex;
    align-items: center;
    gap: 8px;

    .flag-icon {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background-size: cover;
      background-position: center;
    }

    .country-name {
      color: #333;
      font-weight: 500;
    }
  }
}

// Loading 样式
:deep(.el-loading-mask) {
  background-color: rgb(255 255 255 / 90%);
}
</style>
