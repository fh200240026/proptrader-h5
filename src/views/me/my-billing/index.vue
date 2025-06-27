<template>
  <div class="my-billing">
    <sub-page-layout :title="t('MY_BILLING.TITLE')">
      <div class="my-billing-content-container" v-pseudo-class:before="'gradient-bg-header'">
        <!-- 状态切换 -->
        <div class="status-tabs">
          <div
            v-for="tab in tabs"
            :key="tab.value"
            class="tab"
            :class="{ active: currentTab === tab.value }"
            @click="handleTabChange(tab.value)"
            v-touch
          >
            {{ tab.label }}
          </div>
        </div>

        <!-- 账单列表 -->
        <div
          class="billing-list"
          v-loading="unPaidAccountListLoading && !loadingMore"
          v-no-data="noListData"
        >
          <div
            v-for="(bill, index) in bills"
            :key="index"
            class="billing-card"
            v-pseudo-class:before="'gradient-border-3_2'"
          >
            <!-- Proforma编号和状态 -->
            <div class="proforma-info">
              <div class="proforma">
                <span class="label">{{ t('MY_BILLING.LABELS.PROFORMA_NO') }}:</span>
                <span class="value">{{ bill.proformaNo }}</span>
              </div>
              <div class="status-wrapper">
                <count-down
                  v-if="bill.payState === PAY_STATE.WAITING"
                  :seconds="bill.remainingSeconds"
                  @time-up="handleTimeUp(index)"
                />
                <div class="status" :class="`status-${bill.payState}`">
                  {{ bill.payStateStr }}
                </div>
              </div>
            </div>

            <!-- 账户信息表格 -->
            <div class="account-info">
              <div class="info-row">
                <div class="col account-size">{{ t('MY_BILLING.LABELS.ACCOUNT_SIZE') }}</div>
                <div class="col amount-to-pay">{{ t('MY_BILLING.LABELS.AMOUNT_TO_PAY') }}</div>
                <div class="col account">{{ t('MY_BILLING.LABELS.ACCOUNT') }}</div>
                <div class="col order">{{ t('MY_BILLING.LABELS.ORDER') }}</div>
              </div>
              <div class="value-row">
                <div class="col account-size">{{ bill.balance }}</div>
                <div class="col amount-to-pay">${{ bill.price }}</div>
                <div class="col account">MT5</div>
                <div class="col order">${{ bill.orderAmount }}</div>
              </div>
            </div>

            <!-- 日期信息 -->
            <div class="date-info">
              <span class="label">{{ t('MY_BILLING.LABELS.DATES') }}</span>
              <span class="value">{{ bill.date }}</span>
              <van-button
                v-if="bill.payState === PAY_STATE.WAITING && !timeUpList[index]"
                class="pay-btn"
                type="primary"
                @click="handlePay(bill)"
              >
                {{ t('MY_BILLING.LABELS.PAY') }}
              </van-button>
            </div>
          </div>

          <!-- 加载更多 -->
          <load-more
            v-if="bills.length > 0"
            :loading="loadingMore"
            :has-more="hasMore"
            :on-load="handleLoadMore"
            :is-show-no-more="true"
          />
        </div>
      </div>

      <!-- Add Challenge按钮 -->
      <van-button class="add-challenge-btn" type="primary" block @click="handleAddChallenge">
        {{ t('MY_BILLING.BUTTONS.ADD_CHALLENGE') }}
      </van-button>
    </sub-page-layout>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import LoadMore from '@/components/common/LoadMore.vue'
import CountDown from './components/CountDown.vue'
import { useUnPaidAccountListStore } from '@/stores/get-unpaid-account-list'
import { usePayOrderStore } from '@/stores/pay-order'
import { PAY_STATE, PAY_STATE_TEXT } from '@/constants/enums'
import { ROUTES } from '@/constants/routes'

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
const currentTab = ref('')

// 分页参数
const currentPage = ref(1)
const pageSize = ref(5)
const loadingMore = ref(false)

// 本地维护列表数据
const bills = ref([])
const dataCount = ref(0)

// 是否有更多数据
const hasMore = computed(() => {
  return bills.value.length < dataCount.value
})

// 添加倒计时结束标记数组
const timeUpList = ref([])

// 处理倒计时结束
const handleTimeUp = index => {
  timeUpList.value[index] = true
}

// 获取账单列表
const fetchBills = async (isLoadMore = false) => {
  try {
    if (isLoadMore) {
      loadingMore.value = true
    }
    const result = await unPaidAccountListStore.fetchUnPaidAccountList({
      page: currentPage.value,
      limit: pageSize.value,
      payState: currentTab.value
    })

    // 更新数据条数
    dataCount.value = result.dataCount

    // 处理数据合并
    if (isLoadMore) {
      bills.value = [...bills.value, ...result.data]
      // 扩展 timeUpList 数组
      timeUpList.value = timeUpList.value.concat(new Array(result.data.length).fill(false))
    } else {
      bills.value = result.data
      // 重置 timeUpList 数组
      timeUpList.value = new Array(result.data.length).fill(false)
    }
  } finally {
    if (isLoadMore) {
      loadingMore.value = false
    }
  }
}

const noListData = computed(() => {
  return bills.value.length === 0 && unPaidAccountListLoading.value === false
})

// 切换状态标签
const handleTabChange = tab => {
  if (currentTab.value === tab) return
  currentTab.value = tab
  currentPage.value = 1
  bills.value = []
  fetchBills()
}

// 加载更多
const handleLoadMore = async () => {
  if (loadingMore.value || !hasMore.value) return
  currentPage.value++
  await fetchBills(true)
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
    name: ROUTES.PAY_ORDER,
    query: { from: 'billing' }
  })
}

// Add Challenge按钮点击事件
const handleAddChallenge = () => {
  router.push({ name: ROUTES.ADD_CHALLENGE })
}

onMounted(() => {
  fetchBills()
})
</script>

<style lang="scss" scoped>
.my-billing {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: $bg-dark-1;

  .my-billing-content-container {
    flex: 1;

    // height: calc(100vh - var(--van-nav-bar-height) - 100px); // 减去按钮高度和margin
    // height: calc(100% - var(--van-nav-bar-height) - 100px);
    height: calc(100% - var(--van-nav-bar-height) - 60px);
    margin: 10px 20px 0;
    background: $bg-dark-4;
    border-radius: 12px;
    overflow: hidden;

    .status-tabs {
      position: sticky;
      top: 0;
      z-index: 2;
      display: flex;
      justify-content: space-between;
      padding: 20px 5px;

      //   background: $bg-dark-4;
      border-radius: 8px;

      .tab {
        flex: 1;
        color: $text-white-0;
        font-family: $font-family-bold;
        font-size: 13px;
        text-align: center;
        line-height: 15px;
        border-radius: 8px;
        cursor: pointer;

        // &.active {
        //   background: $primary-color;
        // }

        &.active {
          position: relative;
          color: $primary-color;

          &::after {
            position: absolute;
            bottom: -8px;
            left: 50%;
            width: 16px;
            height: 2px;
            content: '';
            transform: translateX(-50%);
            background-color: $primary-color;
            border-radius: 3px;
          }
        }
      }
    }

    .billing-list {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      gap: 25px;
      height: calc(100% - var(--van-nav-bar-height));
      padding: 10px 10px 35px;
      margin-bottom: 100px;
      border-radius: 30px;
      overflow: hidden auto;

      .billing-card {
        position: relative;
        padding: 16px;
        background: $bg-dark-3;
        border-radius: 12px;

        .proforma-info {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 4px;
          margin-bottom: 15px;
          font-size: 13px;
          line-height: 15px;

          .proforma {
            display: flex;
            align-items: center;

            .label {
              color: $text-gray-4;
              margin-right: 2px;
              line-height: 13px;
            }

            .value {
              color: $text-white-0;
              font-family: $font-family-bold;
              font-size: 12px;
              line-height: 12px;
            }
          }

          .status-wrapper {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 5px;

            .status {
              display: flex;
              justify-content: center;
              align-items: center;
              min-height: 26px;
              max-height: 32px;
              padding: 4px 8px;
              background: rgb(242 255 248 / 10%);
              color: $text-white-0;
              font-size: 12px;
              text-align: center;
              min-width: 48px;
              max-width: 88px;
              line-height: 14px;
              border-radius: 8px;

              &.status-2 {
                border: 0.5px solid $primary-color;
                color: $primary-color;
              }

              &.status-1 {
                border: 0.5px solid $success-color;
                color: $success-color;
              }

              &.status-0 {
                border: 0.5px solid $error-color;
                color: $error-color;
              }
            }
          }
        }

        .account-info {
          position: relative;
          margin: 0 -12px;
          margin-bottom: 15px;

          &::after {
            position: absolute;
            right: 10px;
            bottom: 0;
            left: 10px;
            height: 1px;
            background: $text-gray-5;
            content: '';
          }

          .info-row {
            display: flex;
            justify-content: space-between;
            padding: 10px 5px;
            background: $bg-dark-2;
            border-radius: 8px;

            .col {
              color: $text-white-0;
              font-size: 12px;
              text-align: center;
              line-height: 14px;

              &.account-size {
                flex: 1.5;
              }

              &.amount-to-pay {
                flex: 1.8;
              }

              &.account {
                flex: 1.2;
              }

              &.order {
                flex: 1;
              }
            }
          }

          .value-row {
            display: flex;
            justify-content: space-between;
            padding: 15px 14px;

            .col {
              color: $text-white-0;
              font-family: $font-family-bold;
              font-size: 14px;
              line-height: 16px;
              text-align: center;

              &.account-size {
                flex: 1.5;
              }

              &.amount-to-pay {
                flex: 1.8;
              }

              &.account {
                flex: 1;
              }

              &.order {
                flex: 1;
              }
            }
          }
        }

        .date-info {
          display: flex;
          align-items: center;
          font-size: 13px;
          line-height: 15px;

          .label {
            color: $text-gray-4;
            margin-right: 4px;
          }

          .value {
            flex: 1;
            color: $text-white-0;
            font-family: $font-family-bold;
          }

          .pay-btn {
            width: 68px;
            height: 26px;
            margin-left: 10px;
            padding: 0;
            background: $primary-color;
            color: $text-white-0;
            font-family: $font-family-bold;
            font-size: 12px;
            line-height: 14px;
            border: none;
            border-radius: 8px;
          }
        }
      }
    }
  }

  .add-challenge-btn {
    border-radius: 10px;
    width: calc(100% - 60px);
    margin: 25px 30px;
  }
}
</style>
