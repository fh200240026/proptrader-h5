<template>
  <div class="prop-trader-leaderboard-table">
    <div class="table-container">
      <!-- 过滤按钮和日期 -->
      <div class="table-header">
        <div class="filter-buttons">
          <el-button
            v-for="filter in filterOptions"
            :key="filter.value"
            :class="{ active: activeAmount === filter.value }"
            :disabled="loading"
            @click="handleFilterChange(filter.value)"
            class="filter-btn"
          >
            {{ filter.label }}
          </el-button>
        </div>
      </div>

      <!-- 日期显示 -->
      <div class="date-section">
        <div class="date-display">
          {{ currentDate }}
        </div>
      </div>

      <!-- 排行榜表格 -->
      <div class="table-wrapper" v-el-loading="loading">
        <el-table
          :data="leaderboardData"
          class="leaderboard-table"
          header-cell-class-name="table-header-cell"
          cell-class-name="table-cell"
        >
          <el-table-column prop="name" :label="t('LEADERBOARD.NAME')" min-width="250">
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
                  <!-- <img v-if="row.avatar" :src="row.avatar" class="avatar-img" alt="avatar" />
                  <span v-else class="avatar">{{ row.name?.charAt(0) || 'U' }}</span> -->
                  <span class="name">{{ row.name || '-' }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column
            prop="profit"
            :label="t('LEADERBOARD.PROFIT')"
            min-width="150"
            align="left"
          >
            <template #default="{ row }">
              <span class="profit-amount">{{ _formatMoney(row.profit) }}</span>
            </template>
          </el-table-column>

          <el-table-column
            prop="equity"
            :label="t('LEADERBOARD.EQUITY')"
            min-width="150"
            align="left"
          >
            <template #default="{ row }">
              <span class="equity-amount">{{ _formatMoney(row.equity) }}</span>
            </template>
          </el-table-column>

          <el-table-column
            prop="accountSize"
            :label="t('LEADERBOARD.ACCOUNT_SIZE')"
            min-width="140"
            align="left"
          >
            <template #default="{ row }">
              <span class="account-size">{{ _formatMoney(row.accountSize) }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="gain" :label="t('LEADERBOARD.GAIN')" min-width="120" align="left">
            <template #default="{ row }">
              <span :class="['gain-percent', { negative: row.gain < 0 }]">{{
                _formatPercent(row.gain)
              }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="country" :label="t('LEADERBOARD.COUNTRY')" min-width="180">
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
import { computed, onMounted } from 'vue'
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

  return [{ label: t('LEADERBOARD.ALL'), value: 'all' }, ...amounts]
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
    margin-bottom: 24px;

    .filter-buttons {
      display: flex;
      justify-content: flex-start;
      width: 100%;
      flex-wrap: wrap;
      gap: 10px;

      .filter-btn {
        height: 40px;
        margin: 0;
        background: #fff;
        color: #333;
        font-size: 14px;
        font-weight: 600;
        min-width: 130px;
        border: none;
        border-radius: 4px;
        transition: all 0.3s ease;

        &:hover:not(:disabled) {
          border-color: $primary-color;
          color: $primary-color;
          border: 1px solid $primary-color;
        }

        &.active {
          background: $primary-color;
          border-color: $primary-color;
          color: #fff !important;
        }

        &:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      }
    }
  }

  .date-section {
    margin-bottom: 20px;

    .date-display {
      color: #333;
      font-size: 24px;
      font-weight: 500;
      line-height: 1.2;
    }
  }

  .table-wrapper {
    position: relative;
    background: #fff;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgb(0 0 0 / 10%);
    min-height: 500px;
  }
}

:deep(.leaderboard-table) {
  .table-header-cell {
    height: 48px;
    padding: 12px 16px;
    background: #f8f9fa !important;
    color: #333 !important;
    font-size: 14px;
    font-weight: 600;
    border-bottom: 1px solid #eee;
  }

  .table-cell {
    height: 56px;
    padding: 12px 16px;
    font-size: 14px;
    font-weight: 400;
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
    gap: 12px;

    .rank-part {
      display: flex;
      justify-content: center;
      align-items: center;
      min-width: 32px;

      .rank-icon {
        width: 24px;
        height: 24px;
        object-fit: contain;
      }

      .rank-number {
        color: #666;
        font-size: 14px;
        font-weight: 600;
      }
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 8px;

      .avatar-img {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        object-fit: cover;
      }

      .avatar {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 28px;
        height: 28px;
        background: $primary-color-pc;
        color: #fff;
        font-size: 12px;
        font-weight: 600;
        border-radius: 50%;
      }

      .name {
        flex: 1;
        color: #333;
        font-size: 14px;
        font-weight: 500;
      }
    }
  }

  .profit-amount,
  .equity-amount,
  .account-size {
    color: #333;
    font-size: 14px;
    font-weight: 500;
  }

  .gain-percent {
    color: #22c55e;
    font-size: 14px;
    font-weight: 600;

    &.negative {
      color: #ef4444;
    }
  }

  .country-cell {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;

    .flag-icon {
      flex-shrink: 0;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background-size: cover;
      background-position: center;
    }

    .country-name {
      color: #333;
      font-size: 14px;
      font-weight: 500;
    }
  }
}

// Loading 样式
:deep(.el-loading-mask) {
  background-color: rgb(255 255 255 / 90%);
}
</style>
