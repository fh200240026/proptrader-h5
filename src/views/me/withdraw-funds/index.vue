<template>
  <div class="withdraw-funds">
    <sub-page-layout :title="t('WITHDRAW_RECORD.TITLE')">
      <div class="withdraw-funds-content-container" v-pseudo-class:before="'gradient-bg-header'">
        <!-- 时间范围选择 -->
        <div class="date-range">
          <div class="date-input" @click="showStartPicker = true">
            <span class="placeholder" v-if="!startTime">{{
              t('WITHDRAW_RECORD.DATE_RANGE.START_TIME')
            }}</span>
            <span v-else>{{ startTime }}</span>
          </div>
          <span class="separator">-</span>
          <div class="date-input" @click="showEndPicker = true">
            <span class="placeholder" v-if="!endTime">{{
              t('WITHDRAW_RECORD.DATE_RANGE.DEADLINE')
            }}</span>
            <span v-else>{{ endTime }}</span>
          </div>
        </div>

        <!-- 出金记录列表 -->
        <div
          class="withdraw-list"
          v-loading="withdrawRecordStore.loading && !loadingMore"
          v-no-data="noListData"
        >
          <div
            v-for="(record, index) in records"
            :key="index"
            class="withdraw-card"
            v-pseudo-class:before="'gradient-border-3_2'"
          >
            <!-- 日期 -->
            <div class="date-info">
              <span class="label">{{ t('WITHDRAW_RECORD.TABLE.DATE') }}:</span>
              <span class="value">{{ record.createTime }}</span>
            </div>

            <!-- 表格头部 -->
            <div class="table-header">
              <div class="col account">{{ t('WITHDRAW_RECORD.TABLE.ACCOUNT_NO') }}</div>
              <div class="col amount">{{ t('WITHDRAW_RECORD.TABLE.AMOUNT') }}</div>
              <div class="col status">{{ t('WITHDRAW_RECORD.TABLE.STATUS') }}</div>
            </div>

            <!-- 表格内容 -->
            <div class="table-content">
              <div class="col account">
                {{ record.withdrawAccountNo || record.withdrawUsdtUrl }}
              </div>
              <div class="col amount">{{ record.usdtAmount }}(USD)</div>
              <div class="col status" :class="record.state">{{ record.stateStr }}</div>
            </div>
          </div>

          <!-- 加载更多 -->
          <load-more
            v-if="records.length > 0"
            :loading="loadingMore"
            :has-more="hasMore"
            :on-load="handleLoadMore"
            :is-show-no-more="true"
          />
        </div>
      </div>

      <!-- Add按钮 -->
      <van-button class="add-btn" type="primary" block @click="handleAdd">
        {{ t('WITHDRAW_RECORD.BUTTONS.ADD') }}
      </van-button>
    </sub-page-layout>

    <!-- 开始时间选择器 -->
    <date-picker
      v-model="showStartPicker"
      :min-date="minDate"
      :max-date="maxDate"
      :title="t('WITHDRAW_RECORD.DATE_RANGE.START_TIME')"
      @confirm="onStartConfirm"
      @cancel="showStartPicker = false"
    />

    <!-- 结束时间选择器 -->
    <date-picker
      v-model="showEndPicker"
      :min-date="minDate"
      :max-date="maxDate"
      :title="t('WITHDRAW_RECORD.DATE_RANGE.DEADLINE')"
      @confirm="onEndConfirm"
      @cancel="showEndPicker = false"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import DatePicker from '@/components/common/DatePicker.vue'
import LoadMore from '@/components/common/LoadMore.vue'
import { useWithdrawRecordStore } from '@/stores/withdraw-record'
import { ROUTES } from '@/constants/routes'
import { useI18n } from 'vue-i18n'
import dayjs from 'dayjs'

const router = useRouter()
const withdrawRecordStore = useWithdrawRecordStore()
const { t } = useI18n()

// 时间选择相关
const showStartPicker = ref(false)
const showEndPicker = ref(false)
const startTime = ref('')
const endTime = ref('')
const minDate = new Date(2020, 0, 1)
const maxDate = new Date()

// 计算结束日期选择器的最小日期
const endMinDate = computed(() => {
  return startTime.value ? dayjs(startTime.value).toDate() : minDate
})

// 计算开始日期选择器的最大日期
const startMaxDate = computed(() => {
  return endTime.value ? dayjs(endTime.value).toDate() : maxDate
})

// 分页相关
const currentPage = ref(1)
const pageSize = 10
const loadingMore = ref(false)
const hasMore = ref(true)

// 设置默认时间范围为当前日期前的一周内
const initDefaultDateRange = () => {
  const end = dayjs()
  const start = end.subtract(7, 'day')
  startTime.value = start.format('YYYY-MM-DD')
  endTime.value = end.format('YYYY-MM-DD')
}

// 本地维护列表数据
const records = ref([])

// 获取出金记录列表
const fetchRecords = async (isLoadMore = false) => {
  try {
    const params = {
      page: currentPage.value,
      limit: pageSize,
      startTime: startTime.value,
      endTime: endTime.value
    }
    const result = await withdrawRecordStore.fetchWithdrawRecord(params)

    if (isLoadMore) {
      records.value = [...records.value, ...result.data]
    } else {
      records.value = result.data
    }

    // 更新是否有更多数据的状态
    hasMore.value = records.value.length < result.dataCount
  } catch (error) {
    console.error('Error fetching records:', error)
  }
}

// 加载更多
const handleLoadMore = async () => {
  if (loadingMore.value || !hasMore.value) return

  loadingMore.value = true
  currentPage.value++

  try {
    await fetchRecords(true)
  } finally {
    loadingMore.value = false
  }
}

const noListData = computed(() => {
  return records.value.length === 0 && !withdrawRecordStore.loading
})

// 时间选择确认
const onStartConfirm = value => {
  startTime.value = value
  // 如果已有结束日期且小于开始日期，则清空结束日期
  if (endTime.value && dayjs(endTime.value).isBefore(value)) {
    endTime.value = ''
  }
  currentPage.value = 1
  hasMore.value = true
  showStartPicker.value = false
  fetchRecords()
}

const onEndConfirm = value => {
  endTime.value = value
  // 如果已有开始日期且大于结束日期，则清空开始日期
  if (startTime.value && dayjs(startTime.value).isAfter(value)) {
    startTime.value = ''
  }
  currentPage.value = 1
  hasMore.value = true
  showEndPicker.value = false
  fetchRecords()
}

// Add按钮点击事件
const handleAdd = () => {
  router.push({ name: ROUTES.ADD_WITHDRAW_FUNDS })
}

onMounted(() => {
  initDefaultDateRange()
  fetchRecords()
})
</script>

<style lang="scss" scoped>
.withdraw-funds {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: $bg-dark-1;

  .withdraw-funds-content-container {
    flex: 1;
    height: calc(100% - var(--van-nav-bar-height) - 60px);
    margin: 10px 20px 0;
    padding: 20px 10px 0;
    background: $bg-dark-4;
    border-radius: 12px;
    overflow: hidden;

    .date-range {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 20px;

      .date-input {
        flex: 1;
        height: 44px;
        padding: 0 15px;
        background: rgb(255 255 255 / 10%);
        color: $text-white-0;
        font-family: $font-family-bold;
        font-size: 14px;
        text-align: center;
        line-height: 44px;
        cursor: pointer;
        border-radius: 8px;

        .placeholder {
          color: $text-gray-1;
        }
      }

      .separator {
        color: $text-white-0;
        font-size: 16px;
      }
    }

    .withdraw-list {
      display: flex;
      flex-direction: column;
      gap: 15px;
      height: calc(100% - 64px);
      padding-bottom: 15px;
      overflow: hidden auto;

      .withdraw-card {
        position: relative;
        padding: 20px 8px 5px;
        background: transparent;
        border-radius: 12px;

        .date-info {
          margin: 0 5px 15px;
          font-size: 13px;
          line-height: 15px;

          .label {
            color: $text-white-0;
            margin-right: 4px;
          }

          .value {
            color: $text-white-0;
            font-family: $font-family-bold;
          }
        }

        .table-header {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 40px;
          padding: 10px;
          background: $bg-dark-2;
          border-radius: 8px;

          .col {
            color: $text-white-0;
            font-size: 13px;
            text-align: center;
            line-height: 15px;

            &.account {
              flex: 2;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }

            &.amount {
              flex: 1;
            }

            &.status {
              flex: 1;
            }
          }
        }

        .table-content {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 15px 10px;

          .col {
            color: $text-white-0;
            font-family: $font-family-bold;
            font-size: 14px;
            text-align: center;
            line-height: 16px;

            &.account {
              display: -webkit-box;
              flex: 2;
              -webkit-line-clamp: 3;
              -webkit-box-orient: vertical;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: normal;
              word-break: break-all;
            }

            &.amount {
              flex: 1;
            }

            &.status {
              flex: 1;

              &.waiting {
                color: $primary-color;
              }

              &.success {
                color: $success-color;
              }

              &.fail {
                color: $error-color;
              }

              &.partial {
                color: $warning-color;
              }
            }
          }
        }
      }
    }
  }

  .add-btn {
    width: calc(100% - 40px);
    margin: 25px 20px;
    border-radius: 10px;
  }
}
</style>
