<template>
  <div class="payout-detail">
    <sub-page-layout :title="t('PAYOUT_DETAIL.TITLE')">
      <div class="payout-detail-content-container">
        <div
          class="detail-list"
          v-loading="withdrawLogLoading && !loadingMore"
          v-no-data="noListData"
          v-pseudo-class:before="'gradient-bg-header'"
        >
          <div
            v-for="(detail, index) in details"
            :key="index"
            class="detail-card"
            v-pseudo-class:before="'gradient-border-3_2'"
          >
            <!-- 登录账号 -->
            <div class="login-info">
              <span class="label">{{ t('PAYOUT_DETAIL.LOGIN') }}:</span>
              <span class="value">{{ detail.login }}</span>
            </div>

            <!-- 类型、金额、状态表格 -->
            <div class="detail-table">
              <div class="table-header">
                <div class="col type">{{ t('PAYOUT_DETAIL.TYPE') }}</div>
                <div class="col amount">{{ t('PAYOUT_DETAIL.AMOUNT') }}</div>
                <div class="col state">{{ t('PAYOUT_DETAIL.STATE') }}</div>
              </div>
              <div class="table-row">
                <div class="col type">{{ detail.typeStr }}</div>
                <div class="col amount">{{ detail.amount }}</div>
                <div class="col state status" :class="`status-${detail.state}`">
                  {{ detail.stateStr }}
                </div>
              </div>
            </div>

            <!-- 创建时间 -->
            <div class="create-time">
              <span class="label">{{ t('PAYOUT_DETAIL.CREATE_TIME') }}:</span>
              <span class="value">{{ detail.createTime }}</span>
            </div>

            <!-- 详情按钮 -->
            <van-button
              v-if="detail.type === 0 && detail.state === 1"
              class="details-btn"
              @click="handleShowDetail(detail)"
            >
              {{ t('ME.TRANSACTION_LIST.LABELS.BUTTONS') }}
            </van-button>
          </div>

          <!-- 加载更多 -->
          <load-more
            v-if="details.length > 0"
            :loading="loadingMore"
            :has-more="hasMore"
            :on-load="handleLoadMore"
            :is-show-no-more="false"
          />
        </div>
      </div>
    </sub-page-layout>

    <!-- 详情弹窗 -->
    <DetailDialog v-model:open="open" :data="erweiDetail" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import LoadMore from '@/components/common/LoadMore.vue'
import { useWithdrawLogStore } from '@/stores/withdraw-log'
import DetailDialog from '@/views/me/main/components/DetailDialog.vue'

const { t } = useI18n()
const withdrawLogStore = useWithdrawLogStore()
const { loading: withdrawLogLoading } = storeToRefs(withdrawLogStore)

// 分页参数
const currentPage = ref(1)
const pageSize = ref(5)
const loadingMore = ref(false)

// 本地维护列表数据和分页信息
const details = ref([])
const dataCount = ref(0)

// 是否有更多数据
const hasMore = computed(() => {
  return details.value.length < dataCount.value
})

// 展示详情弹窗相关
const open = ref(false)
const erweiDetail = ref({})
const handleShowDetail = item => {
  open.value = true
  erweiDetail.value = item
}

// 获取提现记录
const fetchDetails = async (isLoadMore = false) => {
  try {
    if (isLoadMore) {
      loadingMore.value = true
    }
    const result = await withdrawLogStore.fetchWithdrawLog({
      page: currentPage.value,
      limit: pageSize.value
    })

    // 更新总数据条数
    dataCount.value = result.dataCount

    // 处理数据合并
    if (isLoadMore) {
      details.value = [...details.value, ...result.data]
    } else {
      details.value = result.data
    }
  } finally {
    if (isLoadMore) {
      loadingMore.value = false
    }
  }
}

const noListData = computed(() => {
  return details.value.length === 0 && withdrawLogLoading.value === false
})

// 加载更多
const handleLoadMore = async () => {
  if (loadingMore.value || !hasMore.value) return
  currentPage.value++
  await fetchDetails(true)
}

onMounted(() => {
  fetchDetails()
})
</script>

<style lang="scss" scoped>
.payout-detail {
  height: 100%;
  background: $bg-dark-1;

  .payout-detail-content-container {
    margin: 10px 20px 25px;

    .detail-list {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      gap: 25px;
      padding: 20px 10px;
      background: $bg-dark-4;
      border-radius: 12px;

      .detail-card {
        position: relative;
        padding: 16px;

        // background: rgb(255 252 252 / 8%);
        background: $bg-dark-4;
        border-radius: 12px;

        &:last-child {
          margin-bottom: 0;
        }

        .login-info {
          margin-bottom: 15px;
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

        .detail-table {
          position: relative;
          margin: 0 -12px;

          &::after {
            position: absolute;
            right: 10px;
            bottom: 0;
            left: 10px;
            height: 1px;
            background: $text-gray-5;
            content: '';
          }

          .table-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            height: 40px;
            margin: 0 8px;
            padding: 0 14px;
            background: $bg-dark-2;
            border-radius: 8px;

            .col {
              flex: 1;
              color: $text-white-0;
              font-size: 13px;
              text-align: center;
              line-height: 15px;
            }
          }

          .table-row {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 49px;
            padding: 0 14px;

            .col {
              flex: 1;
              color: $text-white-0;
              font-family: $font-family-bold;
              font-size: 14px;
              line-height: 16px;
              text-align: center;
            }

            .status {
              &.status-3 {
                // color: $warning-color;
              }

              &.status-2 {
                color: $primary-color;
              }

              &.status-1 {
                color: $success-color;
              }

              &.status-0 {
                color: $error-color;
              }
            }
          }
        }

        .create-time {
          margin-top: 12px;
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

        .details-btn {
          display: block;
          width: 200px;
          height: 36px;
          margin: 15px auto 0;
          background: $primary-color;
          color: $text-white-0;
          font-size: 14px;
          border: none;
          border-radius: 10px;
        }
      }
    }
  }
}
</style>
