<template>
  <div class="transaction-list">
    <div class="list-content" v-loading="withdrawLogLoading && isFirstMount">
      <div class="detail-list" v-no-data="noListData">
        <template v-for="(detail, index) in transactions" :key="index">
          <div class="detail-card" v-pseudo-class:before="'gradient-border-3_1'">
            <!-- 登录账号 -->
            <div class="login-info">
              <span class="label">{{ t('ME.TRANSACTION_LIST.LABELS.LOGIN') }}</span>
              <span class="value">{{ detail.login }}</span>
            </div>

            <!-- 类型、金额、状态表格 -->
            <div class="detail-table">
              <div class="table-header">
                <div class="col type">{{ t('ME.TRANSACTION_LIST.LABELS.TYPE') }}</div>
                <div class="col amount">{{ t('ME.TRANSACTION_LIST.LABELS.AMOUNT') }}</div>
                <div class="col state">{{ t('ME.TRANSACTION_LIST.LABELS.STATE') }}</div>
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
              <span class="label">{{ t('ME.TRANSACTION_LIST.LABELS.CREATE_TIME') }}</span>
              <span class="value">{{ detail.createTime }}</span>
            </div>
            <van-button
              v-if="detail.type === 0 && detail.state === 1"
              class="details-btn"
              @click="handleShowDetail(detail)"
            >
              {{ t('ME.TRANSACTION_LIST.LABELS.BUTTONS') }}
            </van-button>
          </div>
        </template>
      </div>
    </div>
    <DetailDialog v-model:open="open" :data="erweiDetail" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onActivated } from 'vue'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { useWithdrawLogStore } from '@/stores/withdraw-log'
import DetailDialog from './DetailDialog.vue'

const withdrawLogStore = useWithdrawLogStore()
const { loading: withdrawLogLoading } = storeToRefs(withdrawLogStore)
const { t } = useI18n()

// 本地维护列表数据
const details = ref([])
let isFirstMount = true

// 只展示前两项内容
const transactions = computed(() => {
  return details.value.slice(0, 2)
})

// 计算是否显示无数据状态
const noListData = computed(() => {
  return details.value.length === 0 && !withdrawLogLoading.value
})

// 获取提现记录
const fetchDetails = async () => {
  try {
    const result = await withdrawLogStore.fetchWithdrawLog({
      page: 1,
      limit: 10
    })
    details.value = result.data || []
  } catch (error) {
    console.error('Failed to fetch withdraw log:', error)
  }
}

// 初始化
const initializeComponent = async () => {
  if (isFirstMount) {
    await fetchDetails()
    isFirstMount = false
  }
}

// 展示详情
const open = ref(false)
const erweiDetail = ref({})
const handleShowDetail = item => {
  open.value = true
  erweiDetail.value = item
}

onMounted(() => {
  console.log('TransactionList onMounted - isFirstMount:', isFirstMount)
  initializeComponent()
})

onActivated(() => {
  console.log('TransactionList onActivated - isFirstMount:', isFirstMount)
  // 只有非首次加载时才重新获取数据
  if (!isFirstMount) {
    fetchDetails()
  }
})
</script>

<style lang="scss" scoped>
.transaction-list {
  // width: 335px;
  width: 100%;
  border-radius: 30px;

  .list-content {
    .detail-list {
      display: flex;
      flex-direction: column;
      gap: 25px;

      .detail-card {
        position: relative;
        padding: 16px;

        // background: rgb(255 252 252 / 5%);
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
            background: $bg-dark-3;
            border-radius: 13px;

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
</style>
