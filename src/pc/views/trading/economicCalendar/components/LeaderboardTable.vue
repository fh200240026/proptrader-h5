<template>
  <div class="leaderboard-table-pc">
    <div class="table-container">
      <div class="table-header">
        <div class="form-laber">{{ $t('ECONOMIC_CALENDAR.DAY') }}：</div>
        <div class="filter-buttons">
          <el-button
            v-for="filter in filterOptions"
            :key="filter.value"
            :type="activedDay === filter.value ? 'primary' : 'default'"
            :class="{ active: activedDay === filter.value }"
            :disabled="loading"
            @click="handleFilterChange(filter.value)"
            class="filter-btn"
          >
            {{ filter.label }}
          </el-button>
        </div>
      </div>
      <div class="table-header">
        <div class="form-laber">{{ $t('ECONOMIC_CALENDAR.IMPACT') }}：</div>
        <div class="checkbox-group">
          <CheckboxGroup v-model:value="impact" :list="impacts" />
        </div>
        <div class="form-laber">{{ $t('ECONOMIC_CALENDAR.RESTRICTIONS') }}：</div>
        <div class="checkbox-group">
          <CheckboxGroup v-model:value="restrictions" :list="restrictionList" />
        </div>
      </div>

      <div class="table-header" style="justify-content: space-between">
        <div style="display: flex; align-items: center">
          <div class="form-laber">{{ $t('ECONOMIC_CALENDAR.TIME_ZONE') }}：</div>
          <el-select class="form-select">
            <el-option :value="1">1</el-option>
          </el-select>
        </div>
        <div class="header-desc">{{ $t('ECONOMIC_CALENDAR.SOURCE') }}</div>
      </div>

      <!-- 排行榜表格 -->
      <div class="table-wrapper" v-loading.fullscreen.lock="loading">
        <el-table
          :data="leaderboardData"
          :stripe="true"
          class="leaderboard-table"
          header-cell-class-name="table-header-cell"
          cell-class-name="table-cell"
        >
          <el-table-column prop="name" label="Name" min-width="180">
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
                  <!-- <span v-else class="avatar">{{ row.name?.charAt(0) || 'U' }}</span> -->
                  <span class="name">{{ row.name || '-' }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="profit" label="Profit" min-width="100" align="left">
            <template #default="{ row }">
              <span class="profit-amount">{{ _formatMoney(row.profit) }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="equity" label="Equity" min-width="100" align="left">
            <template #default="{ row }">
              <span class="equity-amount">{{ _formatMoney(row.equity) }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="accountSize" label="Account Size" min-width="100" align="left">
            <template #default="{ row }">
              <span class="account-size">{{ _formatMoney(row.accountSize) }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="gain" label="Gain %" min-width="100" align="left">
            <template #default="{ row }">
              <span :class="['gain-percent', { negative: row.gain < 0 }]">{{
                _formatPercent(row.gain)
              }}</span>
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
import { useLeaderboardStore } from '@/stores/leaderboard'
import { _formatMoney, _formatPercent } from '@/utils'
import CheckboxGroup from './CheckboxGroup.vue'

const { t, locale } = useI18n()
const $loading = inject('$loading')

// 导入排名图标素材
const rank1Icon = new URL('@/pc/assets/images/leaderboard/pc-leadboard-rank1.png', import.meta.url)
  .href
const rank2Icon = new URL('@/pc/assets/images/leaderboard/pc-leadboard-rank2.png', import.meta.url)
  .href
const rank3Icon = new URL('@/pc/assets/images/leaderboard/pc-leadboard-rank3.png', import.meta.url)
  .href

const leaderboardStore = useLeaderboardStore()

const activedDay = ref('monday')
// 获取金额选项，包含ALL选项
const filterOptions = [
  {
    label: 'Monday',
    value: 'monday'
  },
  {
    label: 'Tuesday',
    value: 'tuesday'
  },
  {
    label: 'Wednesday',
    value: 'wednesday'
  },
  {
    label: 'Thursday',
    value: 'thursday'
  },
  {
    label: 'Friday',
    value: 'friday'
  }
]

const impact = ref([])
const impacts = [
  {
    label: 'Low',
    value: 'low',
    color: '#02C7B4'
  },
  {
    label: 'Medium',
    value: 'medium',
    color: '#FE9B01'
  },
  {
    label: 'High',
    value: 'high',
    color: '#FF3548'
  },
  {
    label: 'Holiday',
    value: 'holiday'
  }
]

const restrictions = ref([])
const restrictionList = [
  {
    label: 'Restrictions',
    value: 'restrictions',
    color: '#FF3548'
  },
  {
    label: 'No Restrictions',
    value: 'noRestrictions',
    color: '#02C7B4'
  }
]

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
  padding: 96px 0 144px;
  background: linear-gradient(180deg, #064854 0%, #f2f2f2 100%);

  .table-container {
    max-width: 1460px;
    margin: 0 auto;
    padding: 0 20px;
  }

  .table-header {
    display: flex;
    align-items: center;
    margin-bottom: 40px;
    .form-laber {
      font-size: 18px;
      font-weight: bold;
      color: #fff;
    }

    .filter-buttons {
      display: flex;

      // gap: 12px;

      .filter-btn {
        height: 40px;
        padding: 8px 16px;
        background: #fff;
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

    .checkbox-group {
      margin-right: 198px;
      .checkbox-item {
        font-size: 16px;
        :deep(.el-checkbox__input) {
          font-size: 24px;
          .el-checkbox__inner {
            width: 24px;
            height: 24px;
            line-height: 24px;
            &:after {
              width: 7px;
            }
          }
        }
      }
    }
    .form-select {
      width: 400px;
    }
    .header-desc {
      font-size: 14px;
      font-weight: 500;
      color: #ffffff;
    }
  }

  .table-wrapper {
    position: relative;
    background: rgb(255 255 255 / 95%);
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 8px 32px rgb(0 0 0 / 10%);
    min-height: 796px;
  }
}

:deep(.leaderboard-table) {
  .table-header-cell {
    height: 72px;
    padding: 16px;
    background: #f8f9fa !important;
    color: #333 !important;
    font-size: 18px;
    font-weight: 600;
    font-weight: bold;
    line-height: 72px;
    border-bottom: 1px solid #e9ecef;
  }

  .table-cell {
    height: 72px;
    padding: 16px;
    font-size: 16px;
    font-weight: 500;
    border-bottom: 1px solid #f1f3f4;
    line-height: 72px;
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
      min-width: 40px;

      .rank-icon {
        width: 32px;
        height: 32px;
        object-fit: contain;
        filter: drop-shadow(0 2px 4px rgb(0 0 0 / 10%));
      }

      .rank-number {
        color: #666;
        font-size: 16px;
        font-weight: 600;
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
        background: #e25728;
        color: #fff;
        font-size: 14px;
        font-weight: 600;
        border-radius: 50%;
      }

      .name {
        flex: 1;
        color: #333;
        font-weight: 500;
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
    font-weight: 600;

    &.negative {
      color: #ef4444;
    }
  }

  .country-cell {
    display: flex;
    align-items: center;
    gap: 9px;

    .flag-icon {
      width: 24px;
      height: 24px;
      border-radius: 50%;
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
