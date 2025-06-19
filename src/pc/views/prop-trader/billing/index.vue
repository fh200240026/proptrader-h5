<template>
  <div class="prop-trader-billing">
    <div class="billing-container">
      <!-- 页面标题 -->
      <div class="page-header">
        <h1 class="page-title">{{ t('MY_BILLING.TITLE') }}</h1>
      </div>

      <!-- 状态切换标签 -->
      <div class="status-tabs">
        <el-button
          v-for="tab in tabs"
          :key="tab.value"
          :class="{ active: currentTab === tab.value }"
          :disabled="loading"
          @click="handleTabChange(tab.value)"
          class="tab-btn"
        >
          {{ tab.label }}
        </el-button>
      </div>

      <!-- 账单表格 -->
      <div class="billing-table-wrapper">
        <el-table
          :data="bills"
          v-el-loading="loading"
          class="billing-table"
          header-cell-class-name="table-header-cell"
          cell-class-name="table-cell"
        >
          <!-- Pay 列 -->
          <el-table-column :label="t('MY_BILLING.LABELS.PAY')" min-width="120" align="center">
            <template #default="{ row }">
              <div class="pay-cell">
                <!-- 需要支付时显示$图标和倒计时 -->
                <template v-if="row.payState === PAY_STATE.WAITING">
                  <span
                    class="pay-icon"
                    @click="!timeUpMap[row.id] ? handlePay(row) : null"
                    :class="{ disabled: timeUpMap[row.id] }"
                  >
                    {{ t('MY_BILLING.LABELS.PAY') }}
                  </span>
                  <CountDown
                    :seconds="row.remainingSeconds"
                    :show-seconds="true"
                    @time-up="handleTimeUp(row)"
                    class="countdown-in-pay"
                  />
                </template>
                <!-- 不需要支付时显示- -->
                <template v-else>
                  <span class="no-pay">-</span>
                </template>
              </div>
            </template>
          </el-table-column>

          <!-- Prop Trader Challenge 列 -->
          <el-table-column :label="t('MY_BILLING.LABELS.PROP_TRADER_CHALLENGE')" min-width="220">
            <template #default="{ row }">
              <div class="challenge-info">
                <div class="challenge-title">
                  {{ t('MY_BILLING.LABELS.PROP_TRADER_CHALLENGE') }}
                </div>
                <div class="account-details">
                  <div class="account-size">
                    {{ t('MY_BILLING.LABELS.ACCOUNT_SIZE') }}: {{ row.balance }}
                  </div>
                  <div class="proforma">
                    {{ t('MY_BILLING.LABELS.PROFORMA_NO') }}: {{ row.proformaNo }}
                  </div>
                </div>
              </div>
            </template>
          </el-table-column>

          <!-- Challenge Type 列 -->
          <el-table-column
            :label="t('ADD_CHALLENGE.CHALLENGE_TYPE.TITLE')"
            min-width="200"
            align="left"
          >
            <template #default="{ row }">
              <div class="challenge-type">{{ row.challengeType || '2 Step' }}</div>
            </template>
          </el-table-column>

          <!-- Dates 列 -->
          <el-table-column :label="t('MY_BILLING.LABELS.DATES')" min-width="220">
            <template #default="{ row }">
              <div class="dates">{{ row.date }}</div>
            </template>
          </el-table-column>

          <!-- Amount To Pay 列 -->
          <el-table-column
            :label="t('MY_BILLING.LABELS.AMOUNT_TO_PAY')"
            min-width="200"
            align="left"
          >
            <template #default="{ row }">
              <div class="amount">${{ row.price }}</div>
            </template>
          </el-table-column>

          <!-- Order 列 -->
          <el-table-column :label="t('MY_BILLING.LABELS.ORDER')" min-width="120" align="left">
            <template #default="{ row }">
              <div class="order">${{ row.orderAmount }}</div>
            </template>
          </el-table-column>

          <!-- Account 列 -->
          <el-table-column :label="t('MY_BILLING.LABELS.ACCOUNT')" min-width="120" align="center">
            <template #default="{ row }">
              <div class="account">MT5</div>
            </template>
          </el-table-column>

          <!-- Status 列 -->
          <el-table-column :label="t('COMMON.STATUS')" min-width="150" align="center">
            <template #default="{ row }">
              <div class="status-cell">
                <div class="status" :class="`status-${row.payState}`">
                  {{ row.payStateStr }}
                </div>
              </div>
            </template>
          </el-table-column>
        </el-table>

        <!-- 分页 -->
        <div class="pagination-wrapper" v-if="bills.length > 0">
          <el-pagination
            v-model:current-page="currentPage"
            :page-size="pageSize"
            :total="dataCount"
            layout="total, prev, pager, next"
            @current-change="handlePageChange"
            :disabled="loading"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, reactive, defineAsyncComponent } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useUnPaidAccountListStore } from '@/stores/get-unpaid-account-list'
import { usePayOrderStore } from '@/stores/pay-order'
import { PAY_STATE, PAY_STATE_TEXT } from '@/constants/enums'
import { ROUTES } from '@/constants/routes'

// 导入倒计时组件（需要创建PC版本或复用移动端版本）
const CountDown = defineAsyncComponent(
  () => import('@/views/me/my-billing/components/CountDown.vue')
)

const router = useRouter()
const payOrderStore = usePayOrderStore()
const { t } = useI18n()

const unPaidAccountListStore = useUnPaidAccountListStore()
const { loading: unPaidAccountListLoading } = storeToRefs(unPaidAccountListStore)

// 状态标签
const tabs = [
  { label: t('MY_BILLING.TABS.ALL'), value: '' },
  { label: t('MY_BILLING.TABS.WAITING'), value: PAY_STATE.WAITING.toString() },
  { label: t('MY_BILLING.TABS.SUCCESS'), value: PAY_STATE.SUCCESS.toString() },
  { label: t('MY_BILLING.TABS.FAIL'), value: PAY_STATE.FAIL.toString() }
]
const currentTab = ref(PAY_STATE.WAITING.toString())

// 分页参数
const currentPage = ref(1)
const pageSize = ref(10) // PC端显示更多数据
const loading = computed(() => unPaidAccountListLoading.value)

// 本地维护列表数据
const bills = ref([])
const dataCount = ref(0)

// 倒计时结束标记对象
const timeUpMap = reactive({})

// 处理倒计时结束
const handleTimeUp = row => {
  timeUpMap[row.id] = true
}

// 获取账单列表
const fetchBills = async (page = 1) => {
  try {
    const result = await unPaidAccountListStore.fetchUnPaidAccountList({
      page,
      limit: pageSize.value,
      payState: currentTab.value
    })

    // 更新数据
    bills.value = result.data
    dataCount.value = result.dataCount

    // 重置倒计时状态
    Object.keys(timeUpMap).forEach(key => delete timeUpMap[key])
  } catch (error) {
    console.error('Failed to fetch bills:', error)
  }
}

// 切换状态标签
const handleTabChange = tab => {
  if (currentTab.value === tab) return
  currentTab.value = tab
  currentPage.value = 1
  fetchBills(1)
}

// 分页变化
const handlePageChange = page => {
  currentPage.value = page
  fetchBills(page)
}

// 支付按钮点击事件
const handlePay = bill => {
  // 准备支付订单数据
  const orderData = {
    id: bill.id,
    proformaNo: bill.proformaNo,
    balance: bill.balance,
    price: bill.price,
    accountType: bill.accountTypeStr,
    isResetOrder: bill.isResetOrder,
    platform: 'MT5',
    tradingAccountCurrency: 'USD'
  }
  // 保存到store
  payOrderStore.setOrderData(orderData)

  // 跳转到支付页面，添加来源标识
  router.push({
    name: ROUTES.PC.PAY_ORDER,
    query: { from: 'billing' }
  })
}

onMounted(() => {
  fetchBills()
})

defineOptions({
  name: 'PropTraderBilling'
})
</script>

<style lang="scss" scoped>
.prop-trader-billing {
  min-height: 100vh;
  background: #f8f9fa;

  .billing-container {
    margin: 0 auto;
    padding: 32px 24px;
  }

  .page-header {
    margin-bottom: 32px;

    .page-title {
      margin: 0;
      color: #1a1a1a;
      font-size: 32px;
      font-weight: 600;
    }
  }

  .status-tabs {
    display: flex;
    gap: 12px;
    margin-bottom: 24px;

    .tab-btn {
      min-width: 130px;
      height: 40px;
      margin: 0;
      background: #fff;
      color: #333;
      font-size: 14px;
      font-weight: 600;
      border: none;
      border-radius: 4px;
      transition: all 0.3s ease;

      &:hover:not(:disabled, .active) {
        border-color: $primary-color;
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

  .billing-table-wrapper {
    background: #fff;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgb(0 0 0 / 6%);
  }

  .pagination-wrapper {
    display: flex;
    justify-content: center;
    padding: 24px;
    border-top: 1px solid #f0f0f0;
  }
}

:deep(.billing-table) {
  .table-header-cell {
    height: 56px;
    padding: 16px;
    background: #fafafa !important;
    color: #333 !important;
    font-size: 14px;
    font-weight: 600;
    border-bottom: 1px solid #e0e0e0;
  }

  .table-cell {
    height: 80px;
    padding: 16px;
    font-size: 14px;
    border-bottom: 1px solid #f5f5f5;
  }

  .el-table__row {
    &:hover {
      background-color: #f8f9fa !important;
    }
  }

  .pay-cell {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;

    .pay-icon {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 28px;

      // width: 24px;
      padding: 0 12px;
      background: $primary-color;
      color: #fff;
      font-size: 13px;
      font-weight: 600;
      border-radius: 4px;
      cursor: pointer;

      &:hover {
        opacity: 0.8;
      }

      &.disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    }

    .countdown-in-pay {
      color: $primary-color;
      font-size: 11px;
      font-weight: 600;
      text-align: center;
      line-height: 1.2;
    }

    .no-pay {
      color: #999;
      font-size: 16px;
      font-weight: 500;
    }
  }

  .challenge-info {
    .challenge-title {
      color: $primary-color;
      font-size: 14px;
      font-weight: 600;
      margin-bottom: 8px;
    }

    .account-details {
      .account-size,
      .proforma {
        color: #666;
        font-size: 13px;
        line-height: 1.4;
      }
    }
  }

  .challenge-type {
    color: #333;
    font-size: 14px;
    font-weight: 500;
  }

  .dates {
    color: #333;
    font-size: 14px;
  }

  .amount,
  .order {
    color: #333;
    font-size: 14px;
    font-weight: 600;
  }

  .account {
    color: #666;
    font-size: 14px;
    font-weight: 500;
  }

  .status-cell {
    display: flex;
    justify-content: center;
    align-items: center;

    .status {
      padding: 4px 12px;
      font-size: 12px;
      font-weight: 500;
      border-radius: 4px;
      text-align: center;
      min-width: 60px;

      &.status-2 {
        background: rgb(255 193 7 / 10%);
        color: #ffc107;
        border: 1px solid rgb(255 193 7 / 30%);
      }

      &.status-1 {
        background: rgb(40 167 69 / 10%);
        color: #28a745;
        border: 1px solid rgb(40 167 69 / 30%);
      }

      &.status-0 {
        background: rgb(220 53 69 / 10%);
        color: #dc3545;
        border: 1px solid rgb(220 53 69 / 30%);
      }
    }
  }
}
</style>
