<template>
  <div class="leaderboard-table-pc">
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
      <div class="table-wrapper" v-loading.fullscreen.lock="loading">
        <el-table
          :data="leaderboardData"
          class="leaderboard-table"
          header-cell-class-name="table-header-cell"
          cell-class-name="table-cell"
        >
          <el-table-column width="80" align="center">
            <template #default="{ row }">
              <div class="rank-cell">
                <span v-if="row.ranking <= 3" class="rank-medal">{{
                  getMedal(row.ranking - 1)
                }}</span>
                <span v-else class="rank-number">{{ row.ranking }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="name" label="Name" min-width="120">
            <template #default="{ row }">
              <div class="name-cell">
                <img v-if="row.avatar" :src="row.avatar" class="avatar-img" alt="avatar" />
                <span v-else class="avatar">{{ row.name?.charAt(0) || 'U' }}</span>
                <span class="name">{{ row.name || '-' }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="profit" label="Profit" min-width="100" align="right">
            <template #default="{ row }">
              <span class="profit-amount">{{ _formatMoney(row.profit) }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="equity" label="Equity" min-width="100" align="right">
            <template #default="{ row }">
              <span class="equity-amount">{{ _formatMoney(row.equity) }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="accountSize" label="Account Size" min-width="120" align="right">
            <template #default="{ row }">
              <span class="account-size">{{ _formatMoney(row.accountSize) }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="gain" label="Gain %" min-width="100" align="right">
            <template #default="{ row }">
              <span class="gain-percent">{{ _formatPercent(row.gain) }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="country" label="Country" min-width="120">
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
import { ref, computed, onMounted, inject } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { useAccountPriceStore } from '@/stores/account-price'
import { useLeaderboardStore } from '@/stores/leaderboard'
import { _formatMoney, _formatPercent } from '@/utils'

const { t, locale } = useI18n()
const $loading = inject('$loading')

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

  return [{ label: 'ALL', value: 'all' }, ...amounts]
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
  const loadingInstance = $loading({
    target: '.table-wrapper',
    text: 'Loading...',
    background: 'rgba(255, 255, 255, 0.9)'
  })
  try {
    await leaderboardStore.setActiveAmount(value)
  } catch (error) {
    console.error('Failed to change filter:', error)
  } finally {
    loadingInstance.close()
  }
}

const getMedal = index => {
  const medals = ['🥇', '🥈', '🥉']
  return medals[index] || ''
}

// 页面加载时获取数据
onMounted(async () => {
  const loadingInstance = $loading({
    target: '.table-wrapper',
    text: 'Loading...',
    background: 'rgba(255, 255, 255, 0.9)'
  })
  try {
    await accountPriceStore.refreshAccountPriceData()
    await leaderboardStore.fetchLeaderboardData()
  } finally {
    loadingInstance.close()
  }
})
</script>

<style lang="scss" scoped>
.leaderboard-table-pc {
  padding: 40px 0 100px;
  background: rgb(255 255 255 / 5%);

  .table-container {
    max-width: 1460px;
    margin: 0 auto;
    padding: 0 20px;
  }

  .table-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 40px;

    .filter-buttons {
      display: flex;
      gap: 8px;

      .filter-btn {
        height: 40px;
        padding: 8px 16px;
        background: #fff;
        color: rgb(255 255 255 / 80%);
        color: #333;
        font-size: 16px;
        font-weight: 600;
        min-width: 125px;
        border-radius: 6px;
        line-height: 72px;

        &:hover:not(:disabled) {
          border-color: #e25728;
        }

        &.active {
          background: #e25728;
          border-color: #e25728;
          color: #fff;
        }

        &:disabled {
          opacity: 0.5;
          cursor: not-allowed;

          &:hover {
            border-color: rgb(255 255 255 / 30%);
            color: #333;
          }
        }
      }
    }

    .date-display {
      color: #fff;
      font-size: 24px;
      font-weight: 500;
    }
  }

  .table-wrapper {
    position: relative;
    background: rgb(255 255 255 / 95%);
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 8px 32px rgb(0 0 0 / 10%);
    min-height: 200px;
  }
}

:deep(.leaderboard-table) {
  .table-header-cell {
    padding: 16px;
    background: #f8f9fa !important;
    color: #333 !important;
    font-size: 16px;
    font-weight: 600;
    border-bottom: 1px solid #e9ecef;
  }

  .table-cell {
    padding: 16px;
    border-bottom: 1px solid #f1f3f4;
  }

  .el-table__row {
    &:hover {
      background-color: #f8f9fa !important;
    }
  }

  .rank-cell {
    display: flex;
    justify-content: center;
    align-items: center;

    .rank-medal {
      font-size: 24px;
    }

    .rank-number {
      color: #666;
      font-weight: 600;
    }
  }

  .name-cell {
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
      background: #e25728;
      color: #fff;
      font-size: 14px;
      font-weight: 600;
      border-radius: 50%;
    }

    .name {
      color: #333;
      font-weight: 500;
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
    font-weight: 600;
  }

  .country-cell {
    display: flex;
    align-items: center;
    gap: 8px;

    .flag-icon {
      width: 20px;
      height: 15px;
      border-radius: 2px;
      background-size: cover;
      background-position: center;
    }

    .country-name {
      color: #333;
    }
  }
}

// Loading遮罩样式
.table-wrapper {
  position: relative;
}
</style>
