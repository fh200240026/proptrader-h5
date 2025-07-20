<template>
  <div class="withdraw-history-page">
    <nav-bar :title="t('AFFILIATE.APPLIED.COMMISSION_WITHDRAWAL_HISTORY')" bg-color="transparent" />

    <div class="withdraw-history-content">
      <div class="commission-list" v-loading="commissionWithdrawLogLoading && !loadingMore">
        <div class="commission-item" v-for="(item, index) in withdrawRecords" :key="index">
          <div class="details-row">
            <div class="details-label">{{ t('AFFILIATE.APPLIED.DATE') }}:</div>
            <div class="details-value">{{ item.createTime }}</div>
          </div>

          <div class="details-row two-col">
            <div class="details-col">
              <div class="details-label">{{ t('AFFILIATE.APPLIED.WITHDRAW_AMOUNT') }}:</div>
              <div class="details-value">{{ item.amount }}</div>
            </div>
            <div class="details-col details-col-2 status-position">
              <div class="details-label">{{ t('AFFILIATE.APPLIED.STATUS') }}:</div>
              <div
                class="details-value status-value"
                :class="{
                  'status-success': item.state === COMMISSION_WITHDRAW_STATE.SUCCESS,
                  'status-fail': item.state === COMMISSION_WITHDRAW_STATE.FAIL,
                  'status-paying': item.state === COMMISSION_WITHDRAW_STATE.PAYING,
                  'status-under-review': item.state === COMMISSION_WITHDRAW_STATE.UNDER_REVIEW
                }"
              >
                {{ getCommissionWithdrawStateText(item.state) }}
              </div>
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
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import NavBar from '@/components/common/NavBar.vue'
import LoadMore from '@/components/common/LoadMore.vue'
import { useCommissionWithdrawLogStore } from '@/stores/get-commission-withdraw-log'
import { COMMISSION_WITHDRAW_STATE, getCommissionWithdrawStateText } from '@/constants/enums'

const { t } = useI18n()
const router = useRouter()
const commissionWithdrawLogStore = useCommissionWithdrawLogStore()

// Use storeToRefs to maintain reactivity
const { commissionWithdrawLogData, loading: commissionWithdrawLogLoading } = storeToRefs(
  commissionWithdrawLogStore
)

// 分页相关
const currentPage = ref(1)
const pageSize = ref(10)
const loadingMore = ref(false)
const hasMore = ref(true)

// 本地维护列表数据
const allWithdrawRecords = ref([])

// 计算属性：获取提现记录列表
const withdrawRecords = computed(() => {
  return allWithdrawRecords.value.length > 0
    ? allWithdrawRecords.value
    : commissionWithdrawLogData.value?.records || []
})

// 计算属性：无数据状态
const noData = computed(() => {
  return (
    !commissionWithdrawLogLoading.value &&
    !loadingMore.value &&
    (!withdrawRecords.value || withdrawRecords.value.length === 0)
  )
})

// 获取佣金提现记录数据
const fetchCommissionWithdrawLog = async (isLoadMore = false) => {
  try {
    const params = {
      page: currentPage.value,
      limit: pageSize.value
    }

    await commissionWithdrawLogStore.fetchCommissionWithdrawLog(params)

    // 更新本地维护的数据列表
    if (isLoadMore) {
      // 加载更多时合并数据
      allWithdrawRecords.value = [
        ...allWithdrawRecords.value,
        ...(commissionWithdrawLogData.value?.records || [])
      ]
    } else {
      // 首次加载或刷新时替换数据
      allWithdrawRecords.value = commissionWithdrawLogData.value?.records || []
    }

    // 更新是否有更多数据
    const total = commissionWithdrawLogData.value?.dataCount || 0
    hasMore.value = allWithdrawRecords.value.length < total
  } catch (error) {
    console.error('Error fetching commission withdraw logs:', error)
  }
}

// 加载更多
const handleLoadMore = async () => {
  if (loadingMore.value || !hasMore.value) return

  loadingMore.value = true
  currentPage.value++

  try {
    await fetchCommissionWithdrawLog(true)
  } finally {
    loadingMore.value = false
  }
}

// 组件加载时获取数据
onMounted(async () => {
  currentPage.value = 1
  await fetchCommissionWithdrawLog()
})
</script>

<style lang="scss" scoped>
.withdraw-history-page {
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

  .withdraw-history-content {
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

  .commission-list {
    padding: 16px;

    .commission-item {
      position: relative;
      padding: 16px;

      // background: rgb(255 252 252 / 8%);

      background: $bg-dark-4;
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
          justify-content: center;
          align-items: center;
          gap: 12px;

          .details-col {
            display: flex;
            align-items: center;
            flex: 3.5;
          }

          .details-col-2 {
            display: flex;
            justify-content: flex-end;
            align-items: center;
            flex: 2;

            &.status-position {
              flex: 3;
              align-self: flex-end;
            }
          }

          .status-value {
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 2px 8px;
            border: 0.5px solid #53b54e;
            background: rgb(83 181 78 / 20%);
            border-radius: 4px;
            font-family: $font-family-sf-ui-display;
            font-size: 11px;
            font-weight: 500;
            line-height: normal;

            &.status-success {
              color: #4caf50;
            }

            &.status-fail {
              color: #f55a5a;
            }

            &.status-paying {
              color: #00c3dc;
            }

            &.status-under-review {
              color: #fdb839;
            }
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
