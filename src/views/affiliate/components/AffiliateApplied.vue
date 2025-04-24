<template>
  <div class="affiliate-applied">
    <!-- 佣金信息卡片 -->
    <div class="commission-card">
      <template v-if="cashableCommissionLoading || commissionLevelLoading">
        <div class="loading-container">
          <van-loading color="#f15b44" />
        </div>
      </template>
      <template v-else>
        <!-- 可提现佣金和级别 -->
        <div class="commission-info">
          <div class="withdrawable-commission">
            <div class="label">{{ t('AFFILIATE.VERIFIED.WITHDRAWABLE_COMMISSION') }}</div>
            <div class="amount">$ {{ cashableCommission }}</div>
            <van-button class="withdraw-btn" @click="handleWithdraw">
              {{ t('AFFILIATE.VERIFIED.WITHDRAW_TO_WALLET') }}
            </van-button>
          </div>

          <div class="commission-level">
            <div class="label">{{ t('AFFILIATE.VERIFIED.COMMISSION_LEVEL') }}</div>
            <div class="level">
              <div class="level-icon" :class="levelClass"></div>
              <span class="level-name">{{ commissionLevel }}</span>
            </div>
          </div>
        </div>
      </template>
    </div>

    <!-- 邀请按钮 -->
    <div class="invite-section">
      <van-button type="primary" block class="invite-btn" @click="handleInvite">
        {{ t('AFFILIATE.VERIFIED.INVITE') }}
      </van-button>
    </div>

    <!-- 链接和工具区域 -->
    <div class="tools-section">
      <div class="tools-header">
        <div class="tab active">{{ t('AFFILIATE.VERIFIED.REFERRAL_LINKS') }}</div>
        <div class="tab">{{ t('AFFILIATE.VERIFIED.QR_CODE') }}</div>
        <div class="tab">{{ t('AFFILIATE.VERIFIED.POSTER') }}</div>
      </div>

      <!-- 查询筛选 -->
      <div class="filter-section">
        <div class="filter-row">
          <div class="filter-label">{{ t('AFFILIATE.VERIFIED.DATE') }}</div>
          <van-field
            class="filter-input date-input"
            readonly
            :value="selectedDate"
            right-icon="arrow-down"
            @click="showDatePicker = true"
          />
        </div>
        <div class="filter-row">
          <div class="filter-label">{{ t('AFFILIATE.VERIFIED.ACCOUNT') }}</div>
          <van-field class="filter-input account-input" v-model="accountInput" placeholder="" />
        </div>

        <van-button class="search-btn" type="primary" @click="handleSearch">
          {{ t('AFFILIATE.VERIFIED.SEARCH') }}
        </van-button>
      </div>
    </div>

    <!-- 佣金数据展示 -->
    <div class="commission-data">
      <template v-if="commissionLogLoading">
        <div class="loading-container">
          <van-loading color="#f15b44" />
        </div>
      </template>
      <template v-else>
        <div class="data-row">
          <div class="data-label">{{ t('AFFILIATE.VERIFIED.SALES_QUANTITY') }}</div>
          <div class="data-value">{{ commissionLogData.salesNum }}</div>
          <div class="data-label">{{ t('AFFILIATE.VERIFIED.SALES_AMOUNT') }}</div>
          <div class="data-value">{{ commissionLogData.salesAmount }}</div>
        </div>
      </template>
    </div>

    <!-- 佣金详情 -->
    <div class="commission-details">
      <div class="details-header">
        <div class="title">{{ t('AFFILIATE.VERIFIED.COMMISSION_DETAILS') }}</div>
        <div class="view-more">{{ t('AFFILIATE.VERIFIED.DETAILS') }} ></div>
      </div>

      <template v-if="commissionLogLoading">
        <div class="loading-container">
          <van-loading color="#f15b44" />
        </div>
      </template>
      <template v-else>
        <div
          class="details-content"
          v-if="commissionLogData.records && commissionLogData.records.length > 0"
        >
          <div class="details-row">
            <div class="details-label">{{ t('AFFILIATE.VERIFIED.DATE') }}:</div>
            <div class="details-value">{{ commissionLogData.records[0]?.createTime }}</div>
          </div>
          <div class="details-row">
            <div class="details-label">{{ t('AFFILIATE.VERIFIED.ACCOUNT') }}:</div>
            <div class="details-value">{{ commissionLogData.records[0]?.email }}</div>
          </div>
          <div class="details-row">
            <div class="details-label">{{ t('AFFILIATE.VERIFIED.BILL_PRODUCT') }}:</div>
            <div class="details-value">{{ commissionLogData.records[0]?.productBalance }}</div>
          </div>
          <div class="details-row">
            <div class="details-label">{{ t('AFFILIATE.VERIFIED.BILL_AMOUNT') }}:</div>
            <div class="details-value">{{ commissionLogData.records[0]?.billAmount }}</div>
          </div>
          <div class="details-row">
            <div class="details-label">{{ t('AFFILIATE.VERIFIED.COMMISSION_RATE') }}:</div>
            <div class="details-value">{{ commissionLogData.records[0]?.commissionRate }}</div>
          </div>
          <div class="details-row">
            <div class="details-label">{{ t('AFFILIATE.VERIFIED.COMMISSION') }}:</div>
            <div class="details-value commission-value">
              {{ commissionLogData.records[0]?.commission }}
            </div>
          </div>
        </div>
        <div class="no-data" v-else>
          {{ t('COMMON.NO_DATA') }}
        </div>
      </template>
    </div>

    <!-- 佣金提现历史 -->
    <div class="commission-history">
      <div class="history-header">
        <div class="title">{{ t('AFFILIATE.VERIFIED.COMMISSION_WITHDRAWAL_HISTORY') }}</div>
        <div class="view-more">{{ t('AFFILIATE.VERIFIED.DETAILS') }} ></div>
      </div>

      <template v-if="commissionWithdrawLogLoading">
        <div class="loading-container">
          <van-loading color="#f15b44" />
        </div>
      </template>
      <template v-else>
        <div
          class="history-content"
          v-if="commissionWithdrawLogData.records && commissionWithdrawLogData.records.length > 0"
        >
          <div class="history-row">
            <div class="history-label">{{ t('AFFILIATE.VERIFIED.DATE') }}:</div>
            <div class="history-value">{{ commissionWithdrawLogData.records[0]?.createTime }}</div>
          </div>
          <div class="history-row">
            <div class="history-label">{{ t('AFFILIATE.VERIFIED.WITHDRAW_AMOUNT') }}:</div>
            <div class="history-value">{{ commissionWithdrawLogData.records[0]?.amount }}</div>
          </div>
          <div class="history-row">
            <div class="history-label">{{ t('AFFILIATE.VERIFIED.STATUS') }}:</div>
            <div
              class="history-value"
              :class="{ 'status-success': commissionWithdrawLogData.records[0]?.state === '成功' }"
            >
              {{ commissionWithdrawLogData.records[0]?.stateStr }}
            </div>
          </div>
        </div>
        <div class="no-data" v-else>
          {{ t('COMMON.NO_DATA') }}
        </div>
      </template>
    </div>

    <!-- 日期选择器 -->
    <van-popup v-model:show="showDatePicker" position="bottom">
      <van-date-picker
        :title="t('AFFILIATE.VERIFIED.SELECT_DATE')"
        :columns-type="['year', 'month', 'day']"
        @confirm="onDateConfirm"
        @cancel="showDatePicker = false"
      />
    </van-popup>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { showToast } from 'vant'
import { storeToRefs } from 'pinia'
import { useCommissionLevelStore } from '@/stores/get-commission-level'
import { useCashableCommissionStore } from '@/stores/get-cashable-commission'
import { useCommissionLogStore } from '@/stores/get-commission-log'
import { useCommissionWithdrawLogStore } from '@/stores/get-commission-withdraw-log'

const { t } = useI18n()

// 初始化各个Store
const commissionLevelStore = useCommissionLevelStore()
const cashableCommissionStore = useCashableCommissionStore()
const commissionLogStore = useCommissionLogStore()
const commissionWithdrawLogStore = useCommissionWithdrawLogStore()

// 从Store中获取响应式状态
const { commissionLevel, loading: commissionLevelLoading } = storeToRefs(commissionLevelStore)
const { cashableCommission, loading: cashableCommissionLoading } =
  storeToRefs(cashableCommissionStore)
const { commissionLogData, loading: commissionLogLoading } = storeToRefs(commissionLogStore)
const { commissionWithdrawLogData, loading: commissionWithdrawLogLoading } = storeToRefs(
  commissionWithdrawLogStore
)

// 计算属性：佣金等级样式类
const levelClass = computed(() => {
  const level = commissionLevel.value.toLowerCase()
  return level === 'bronze' || level === 'silver' || level === 'gold' || level === 'platinum'
    ? level
    : 'bronze'
})

// 分页参数
const currentPage = ref(1)
const pageSize = ref(10)

// 佣金记录查询参数
const queryParams = ref({
  email: '',
  startDate: '',
  endDate: '',
  page: currentPage.value,
  limit: pageSize.value
})

// 日期选择器
const showDatePicker = ref(false)
const selectedDate = ref('')
const accountInput = ref('')

// 从API加载所有数据
const loadAllData = async () => {
  try {
    // 并行加载数据
    await Promise.all([
      fetchCommissionLevel(),
      fetchCashableCommission(),
      fetchCommissionLog(),
      fetchCommissionWithdrawLog()
    ])
  } catch (error) {
    console.error('Error loading affiliate data:', error)
    showToast({
      message: t('MESSAGES.ERROR.LOADING_FAILED'),
      position: 'middle'
    })
  }
}

// 获取佣金等级
const fetchCommissionLevel = async () => {
  return commissionLevelStore.fetchCommissionLevel()
}

// 获取可提现佣金金额
const fetchCashableCommission = async () => {
  return cashableCommissionStore.fetchCashableCommission()
}

// 获取佣金记录
const fetchCommissionLog = async (params = queryParams.value) => {
  return commissionLogStore.fetchCommissionLog(params)
}

// 获取佣金提现记录
const fetchCommissionWithdrawLog = async () => {
  const params = {
    page: currentPage.value,
    limit: pageSize.value
  }
  return commissionWithdrawLogStore.fetchCommissionWithdrawLog(params)
}

// 处理日期确认
const onDateConfirm = value => {
  selectedDate.value = value.join('-')
  showDatePicker.value = false
}

// 处理搜索
const handleSearch = () => {
  queryParams.value.email = accountInput.value
  queryParams.value.startDate = selectedDate.value
  fetchCommissionLog()
}

// 处理提现到钱包
const handleWithdraw = () => {
  showToast(t('AFFILIATE.VERIFIED.WITHDRAW_SUCCESS'))
  // 实际应用中会调用API处理提现
}

// 处理邀请
const handleInvite = () => {
  // 复制邀请链接
  //   copy('https://example.com/invite/123456')
  showToast(t('AFFILIATE.VERIFIED.LINK_COPIED'))
}

// 组件加载时获取数据
onMounted(() => {
  loadAllData()
})
</script>

<style lang="scss" scoped>
.affiliate-applied {
  color: #fff;

  .commission-card {
    padding: 20px;
    background: linear-gradient(45deg, #0b1e3a, #122e54);
    border-radius: 16px;
    margin-bottom: 20px;

    .commission-info {
      display: flex;

      .withdrawable-commission {
        flex: 3;
        padding-right: 15px;
        border-right: 1px solid rgb(255 255 255 / 10%);

        .label {
          font-size: 14px;
          opacity: 0.8;
          margin-bottom: 8px;
        }

        .amount {
          color: #f15b44;
          font-size: 24px;
          font-weight: bold;
          margin-bottom: 12px;
        }

        .withdraw-btn {
          height: 32px;
          padding: 0 12px;
          background: rgb(241 91 68 / 20%);
          color: #f15b44;
          border: 1px solid #f15b44;
          border-radius: 16px;
          font-size: 12px;
        }
      }

      .commission-level {
        flex: 2;
        padding-left: 15px;

        .label {
          font-size: 14px;
          opacity: 0.8;
          margin-bottom: 8px;
        }

        .level {
          display: flex;
          align-items: center;

          .level-icon {
            width: 20px;
            height: 20px;
            border-radius: 50%;
            margin-right: 8px;

            &.bronze {
              background: #cd7f32;
            }

            &.silver {
              background: #c0c0c0;
            }

            &.gold {
              background: #ffd700;
            }

            &.platinum {
              background: #e5e4e2;
            }
          }

          .level-name {
            font-size: 16px;
            font-weight: bold;
          }
        }
      }
    }
  }

  .invite-section {
    margin-bottom: 20px;

    .invite-btn {
      height: 44px;
      background: #4caf50;
      border: none;
      border-radius: 22px;
      font-size: 16px;
      font-weight: bold;
    }
  }

  .tools-section {
    padding: 16px;
    background: rgb(255 255 255 / 5%);
    border-radius: 16px;
    margin-bottom: 20px;

    .tools-header {
      display: flex;
      border-bottom: 1px solid rgb(255 255 255 / 10%);
      margin-bottom: 16px;

      .tab {
        position: relative;
        flex: 1;
        padding: 12px 0;
        font-size: 14px;
        text-align: center;

        &.active {
          color: #f15b44;
          font-weight: bold;

          &::after {
            content: '';
            position: absolute;
            bottom: -1px;
            left: 50%;
            transform: translateX(-50%);
            width: 30px;
            height: 2px;
            background: #f15b44;
            border-radius: 2px;
          }
        }
      }
    }

    .filter-section {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;

      .filter-row {
        flex: 1;
        min-width: 120px;

        .filter-label {
          font-size: 14px;
          margin-bottom: 8px;
        }

        .filter-input {
          background: rgb(255 255 255 / 10%);
          border-radius: 8px;

          :deep(.van-field__control) {
            color: #fff;
          }

          :deep(.van-field__right-icon) {
            color: #fff;
          }
        }
      }

      .search-btn {
        height: 36px;
        padding: 0 16px;
        background: #f15b44;
        font-size: 14px;
        margin-top: auto;
        border: none;
        border-radius: 8px;
      }
    }
  }

  .commission-data {
    padding: 16px;
    background: rgb(255 255 255 / 5%);
    border-radius: 16px;
    margin-bottom: 20px;

    .data-row {
      display: flex;
      flex-wrap: wrap;

      .data-label {
        flex: 1;
        font-size: 14px;
        opacity: 0.8;
        min-width: 100px;
      }

      .data-value {
        flex: 1;
        font-size: 16px;
        font-weight: bold;
        min-width: 50px;
      }
    }
  }

  .commission-details,
  .commission-history {
    padding: 16px;
    background: rgb(255 255 255 / 5%);
    border-radius: 16px;
    margin-bottom: 20px;

    .details-header,
    .history-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;

      .title {
        font-size: 16px;
        font-weight: bold;
      }

      .view-more {
        color: #f15b44;
        font-size: 12px;
      }
    }

    .details-content,
    .history-content {
      padding: 12px;
      background: rgb(255 255 255 / 5%);
      border-radius: 12px;

      .details-row,
      .history-row {
        display: flex;
        margin-bottom: 8px;

        &:last-child {
          margin-bottom: 0;
        }

        .details-label,
        .history-label {
          flex: 1;
          font-size: 14px;
          opacity: 0.8;
        }

        .details-value,
        .history-value {
          flex: 1;
          font-size: 14px;

          &.commission-value {
            color: #f15b44;
            font-weight: bold;
          }

          &.status-success {
            color: #4caf50;
            font-weight: bold;
          }
        }
      }
    }
  }

  .no-data {
    padding: 16px;
    color: rgb(255 255 255 / 60%);
    font-size: 14px;
    text-align: center;
  }

  .loading-container {
    display: flex;
    justify-content: center;
    padding: 20px 0;
  }

  .error-message {
    margin: 10px 0;
    padding: 10px;
    background: rgb(255 79 79 / 10%);
    color: #ff4f4f;
    font-size: 14px;
    text-align: center;
    border: 1px solid rgb(255 79 79 / 30%);
    border-radius: 8px;
  }
}
</style>
