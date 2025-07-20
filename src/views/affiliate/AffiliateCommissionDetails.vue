<template>
  <div class="commission-details-page">
    <nav-bar :title="t('AFFILIATE.APPLIED.COMMISSION_DETAILS')" bg-color="transparent" />

    <div class="commission-details-content">
      <!-- 合并查询筛选和佣金数据展示 -->
      <div class="filter-data-container">
        <!-- 查询筛选部分 -->
        <div class="filter-section">
          <div class="filter-inputs">
            <div class="filter-row">
              <div class="filter-label">{{ t('AFFILIATE.APPLIED.DATE') }}</div>
              <div class="date-range">
                <div class="custom-field" @click="showStartPicker = true">
                  <van-field
                    class="filter-input date-input"
                    v-model="startDate"
                    readonly
                    :placeholder="t('AFFILIATE.APPLIED.START_DATE')"
                  />
                  <div v-if="startDate" class="clear-icon" @click.stop="clearStartDate">
                    <van-icon name="clear" />
                  </div>
                </div>
                <span class="separator">-</span>
                <div class="custom-field" @click="showEndPicker = true">
                  <van-field
                    class="filter-input date-input"
                    v-model="endDate"
                    readonly
                    :placeholder="t('AFFILIATE.APPLIED.END_DATE')"
                  />
                  <div v-if="endDate" class="clear-icon" @click.stop="clearEndDate">
                    <van-icon name="clear" />
                  </div>
                </div>
              </div>
            </div>

            <div class="filter-row">
              <div class="filter-label">{{ t('AFFILIATE.APPLIED.ACCOUNT') }}</div>
              <van-field
                class="filter-input account-input"
                v-model="accountInput"
                placeholder=""
                clearable
              />
            </div>
          </div>

          <van-button
            class="search-btn"
            type="primary"
            @click="handleSearch"
            :loading="searchLoading"
            loading-text=""
          >
            {{ t('AFFILIATE.APPLIED.SEARCH') }}
          </van-button>
        </div>

        <!-- 佣金数据展示部分 -->
        <div class="data-display">
          <div class="data-row">
            <div class="data-col">
              <div class="data-label">{{ t('AFFILIATE.APPLIED.SALES_QUANTITY') }}:</div>
              <div class="data-value sales-quantity">{{ commissionLogData.salesNum || 0 }}</div>
            </div>
            <div class="data-col">
              <div class="data-label">{{ t('AFFILIATE.APPLIED.SALES_AMOUNT') }}:</div>
              <div class="data-value sales-amount">$ {{ commissionLogData.salesAmount || 0 }}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="commission-list" v-loading="commissionLogLoading && !loadingMore">
        <div class="commission-item" v-for="(item, index) in allCommissionRecords" :key="index">
          <div class="details-row">
            <div class="details-label">{{ t('AFFILIATE.APPLIED.DATE') }}:</div>
            <div class="details-value">{{ item.createTime }}</div>
          </div>

          <div class="details-row two-col">
            <div class="details-col">
              <div class="details-label">{{ t('AFFILIATE.APPLIED.ACCOUNT') }}:</div>
              <div class="details-value">{{ item.email }}</div>
            </div>
            <div class="details-col details-col-2">
              <div class="details-label">{{ t('AFFILIATE.APPLIED.BILL_PRODUCT') }}:</div>
              <div class="details-value">{{ item.productBalance }}</div>
            </div>
          </div>

          <div class="details-row">
            <div class="details-label">{{ t('AFFILIATE.APPLIED.BILL_AMOUNT') }}:</div>
            <div class="details-value">{{ item.billAmount }}</div>
          </div>

          <!-- 佣金类型行 -->
          <div class="details-row">
            <div class="details-label">{{ t('AFFILIATE.APPLIED.COMMISSION_TYPE') }}:</div>
            <div class="details-value">{{ getCommissionTypeText(item.type) }}</div>
          </div>

          <div class="details-row two-col">
            <div class="details-col">
              <div class="details-label">{{ t('AFFILIATE.APPLIED.COMMISSION_RATE') }}:</div>
              <div class="details-value">{{ (item.commissionRate ?? 0) * 100 }}%</div>
            </div>
            <div class="details-col details-col-2">
              <div class="details-label">{{ t('AFFILIATE.APPLIED.COMMISSION') }}:</div>
              <div class="details-value">{{ item.commission }}</div>
            </div>
          </div>
        </div>

        <!-- 加载更多 -->
        <load-more
          :loading="loadingMore"
          :has-more="hasMore"
          :on-load="handleLoadMore"
          :is-show-no-more="true"
        />
      </div>

      <!-- 日期选择器组件 -->
      <date-picker
        v-model="showStartPicker"
        :min-date="minDate"
        :max-date="maxDate"
        :title="t('AFFILIATE.APPLIED.START_DATE')"
        @confirm="onStartDateConfirm"
        @cancel="showStartPicker = false"
      />

      <date-picker
        v-model="showEndPicker"
        :min-date="minDate"
        :max-date="maxDate"
        :title="t('AFFILIATE.APPLIED.END_DATE')"
        @confirm="onEndDateConfirm"
        @cancel="showEndPicker = false"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { showToast, Icon } from 'vant'
import NavBar from '@/components/common/NavBar.vue'
import DatePicker from '@/components/common/DatePicker.vue'
import LoadMore from '@/components/common/LoadMore.vue'
import { useCommissionLogStore } from '@/stores/get-commission-log'
import { storeToRefs } from 'pinia'
import { getCommissionTypeText } from '@/constants/enums'

const { t } = useI18n()
const router = useRouter()
const commissionLogStore = useCommissionLogStore()

// 使用 storeToRefs 来保持响应性
const { commissionLogData, loading: commissionLogLoading } = storeToRefs(commissionLogStore)

// 当前页码和分页大小
const currentPage = ref(1)
const pageSize = ref(10)
const loadingMore = ref(false)
const hasMore = ref(true)

// 本地维护列表数据
const allCommissionRecords = ref([])

// 日期选择器相关
const showStartPicker = ref(false)
const showEndPicker = ref(false)
const startDate = ref('')
const endDate = ref('')
const accountInput = ref('')
const minDate = new Date(2020, 0, 1) // 设置最小日期为2020-01-01
const maxDate = new Date() // 设置最大日期为当前日期

// 搜索加载状态
const searchLoading = ref(false)

// 查询参数
const queryParams = ref({
  email: '',
  startDate: '',
  endDate: '',
  page: currentPage.value,
  limit: pageSize.value
})

// 计算属性：获取佣金记录列表
const commissionRecords = computed(() => {
  return commissionLogData.value?.records || []
})

// 计算属性：无数据状态
const noData = computed(() => {
  return (
    !commissionLogLoading.value &&
    !loadingMore.value &&
    allCommissionRecords.value.length === 0 &&
    (!commissionRecords.value || commissionRecords.value.length === 0)
  )
})

// 处理开始日期确认
const onStartDateConfirm = formattedDate => {
  console.log('Start date selected:', formattedDate)
  startDate.value = formattedDate
  // 更新查询参数
  queryParams.value.startDate = formattedDate
}

// 处理结束日期确认
const onEndDateConfirm = formattedDate => {
  console.log('End date selected:', formattedDate)
  endDate.value = formattedDate
  // 更新查询参数
  queryParams.value.endDate = formattedDate
}

// 清除开始日期
const clearStartDate = event => {
  event.stopPropagation()
  startDate.value = ''
  // 更新查询参数
  queryParams.value.startDate = ''
}

// 清除结束日期
const clearEndDate = event => {
  event.stopPropagation()
  endDate.value = ''
  // 更新查询参数
  queryParams.value.endDate = ''
}

// 处理搜索
const handleSearch = async () => {
  searchLoading.value = true
  currentPage.value = 1
  allCommissionRecords.value = []
  hasMore.value = true

  try {
    queryParams.value.email = accountInput.value
    queryParams.value.startDate = startDate.value
    queryParams.value.endDate = endDate.value
    queryParams.value.page = currentPage.value
    await fetchCommissionLog()
  } catch (error) {
    console.error('Search error:', error)
    showToast({
      message: t('MESSAGES.ERROR.OPERATION_FAILED'),
      position: 'middle'
    })
  } finally {
    searchLoading.value = false
  }
}

// 获取佣金记录数据
const fetchCommissionLog = async (isLoadMore = false) => {
  try {
    queryParams.value.page = currentPage.value
    await commissionLogStore.fetchCommissionLog(queryParams.value)

    // 更新本地维护的数据列表
    if (isLoadMore) {
      // 加载更多时合并数据
      allCommissionRecords.value = [
        ...allCommissionRecords.value,
        ...(commissionLogData.value?.records || [])
      ]
    } else {
      // 首次加载或刷新时替换数据
      allCommissionRecords.value = commissionLogData.value?.records || []
    }

    // 更新是否有更多数据
    const total = commissionLogData.value?.dataCount || 0
    hasMore.value = allCommissionRecords.value.length < total

    console.log('Commission records:', allCommissionRecords.value) // 添加日志
  } catch (error) {
    console.error('Error fetching commission log:', error)
  }
}

// 加载更多
const handleLoadMore = async () => {
  if (loadingMore.value || !hasMore.value) return

  loadingMore.value = true
  currentPage.value++

  try {
    await fetchCommissionLog(true)
  } finally {
    loadingMore.value = false
  }
}

// 组件加载时获取数据
onMounted(async () => {
  currentPage.value = 1
  await fetchCommissionLog()
})
</script>

<style lang="scss" scoped>
.commission-details-page {
  position: relative;
  width: 100%;
  height: 100%;

  // background: linear-gradient(91deg, #0b2334 0%, #242893 97%);
  background: $bg-dark-1;
  font-family: $font-family-sf-ui-display;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
  }

  :deep(.van-nav-bar__title) {
    font-size: 16px;
    font-weight: bold;
    line-height: normal;
    max-width: 80%;
  }

  .commission-details-content {
    position: absolute;
    top: var(--van-nav-bar-height);
    width: 100%;
    height: calc(100% - var(--van-nav-bar-height));

    // background: linear-gradient(91deg, #0b2334 0%, #242893 97%);
    background: $bg-dark-1;
    overflow: hidden auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: none;
    padding-bottom: calc(env(safe-area-inset-bottom));
  }

  .filter-data-container {
    position: relative;
    margin: 16px 16px 0;
    background: rgb(255 252 252 / 8%);
    border-radius: 10px;
    overflow: hidden;
    margin-bottom: 20px;
    border: 0.5px solid rgb(255 255 255 / 20%);
  }

  .filter-section {
    display: flex;
    flex-direction: column;
    padding: 16px;
    background: transparent;
    border-bottom: 1px dashed rgb(255 255 255 / 20%);

    .filter-inputs {
      margin-bottom: 16px;

      .filter-row {
        margin-bottom: 12px;
        display: flex;
        align-items: center;

        &:last-child {
          margin-bottom: 0;
        }

        .filter-label {
          width: 53px;
          margin-right: 5px;
          color: #fff;
          font-family: $font-family-sf-ui-display;
          font-size: 14px;
          font-weight: 500;
          line-height: normal;
        }

        .date-range {
          display: flex;
          align-items: center;
          flex: 1;
          gap: 10px;

          .custom-field {
            position: relative;
            flex: 1;

            .date-input {
              flex: 1;
              height: 24px;
              padding: 0 8px !important;

              // background: #1a2634;
              background: $bg-dark-3;
              color: #fff;
              font-size: 14px;
              overflow: hidden;
              border-radius: 6px;

              :deep(.van-field__control) {
                height: 24px;
                color: #fff;
                font-size: 14px;
                text-align: left;
              }
            }

            .clear-icon {
              position: absolute;
              top: 0;
              right: 5px;
              z-index: 2;
              display: flex;
              align-items: center;
              height: 24px;
              color: rgb(255 255 255 / 60%);
              font-size: 16px;
              cursor: pointer;
            }
          }

          .separator {
            color: #fff;
            font-size: 14px;
          }
        }

        .filter-input {
          flex: 1;
          padding: 0 12px !important;

          // background: #1a2634;
          background: $bg-dark-3;
          border-radius: 6px;
          overflow: hidden;

          :deep(.van-field__control) {
            height: 24px;
            color: #fff;
            font-size: 14px;
          }

          :deep(.van-field__right-icon) {
            color: rgb(255 255 255 / 60%);
          }
        }
      }
    }

    .search-btn {
      width: 100%;
      height: 36px;

      // background: linear-gradient(180deg, $primary-color 0%, #fcaf3a 100%);
      background: $primary-color;
      font-size: 14px;
      font-weight: 500;
      border: none;
      border-radius: 6px;
    }
  }

  .data-display {
    padding: 16px;

    .data-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;

      .data-col {
        display: flex;
        align-items: center;
        flex: 1;
        flex-wrap: wrap;
        gap: 8px;

        .data-label {
          color: #fff;
          font-family: $font-family-sf-ui-display;
          font-size: 14px;
          font-weight: 500;
          line-height: normal;
        }

        .data-value {
          font-family: $font-family-sf-ui-display;
          font-size: 13px;
          font-weight: bold;
          line-height: normal;

          &.sales-quantity {
            // color: #ff5e37;
            color: $primary-color;
          }

          &.sales-amount {
            // color: #ff5e37;
            color: $primary-color;
          }
        }
      }
    }
  }

  .commission-list {
    position: absolute;
    top: 0;
    height: calc(100% - var(--van-nav-bar-height) - 200px);
    padding: 0 16px 16px;
    overflow: hidden auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: none;
    padding-bottom: calc(env(safe-area-inset-bottom));

    .commission-item {
      position: relative;
      padding: 16px;
      background: rgb(255 252 252 / 8%);
      margin-bottom: 16px;
      border-radius: 10px;

      &::before {
        position: absolute;
        inset: 0;
        content: '';
        border: 0.5px solid rgb(255 255 255 / 40%);
        border-radius: 10px;
        pointer-events: none;
      }

      .details-row {
        display: flex;
        margin-bottom: 16px;

        &.two-col {
          display: flex;
          justify-content: space-between;
          gap: 12px;

          .details-col {
            display: flex;
            flex: 3.5;
            flex-wrap: wrap;
          }

          .details-col-2 {
            display: flex;
            flex: 2;
          }
        }

        &:last-child {
          margin-bottom: 0;
        }

        .details-label {
          color: #fff;
          font-family: $font-family-sf-ui-display;
          font-size: 13px;
          font-weight: normal;
          line-height: normal;
          margin-right: 5px;
          white-space: nowrap;
        }

        .details-value {
          color: #fff;
          font-family: $font-family-sf-ui-display;
          font-size: 13px;
          font-weight: 500;
          line-height: normal;
          word-break: break-all;
        }
      }
    }
  }
}
</style>
