<template>
  <div class="bank">
    <router-view v-slot="{ Component }">
      <keep-alive>
        <component :is="Component" />
      </keep-alive>
    </router-view>

    <sub-page-layout :title="t('ME.BANK.TITLE')" v-if="$route.name === ROUTES.BANK">
      <div
        class="bank-content-container"
        v-loading="bankLoading && !loadingMore"
        v-pseudo-class:before="'gradient-bg-header'"
      >
        <div class="bank-card-list" v-no-data="noListData">
          <!-- 银行卡列表 -->
          <div
            v-for="(bank, index) in bankList"
            :key="index"
            class="bank-card"
            v-pseudo-class:before="'gradient-border-3_2'"
          >
            <div class="bank-card-header">
              <div class="account-type">
                <span class="label">{{ t('ME.BANK.ACCOUNT_TYPE') }}</span>
                <span class="value">{{ bank.typeStr }}</span>
              </div>
              <van-switch
                :model-value="Number(bank.state) === BANK_STATE.ENABLED"
                size="20"
                class="switch-btn"
                :loading="bank.switching"
                @change="handleSwitchChange(bank)"
              />
            </div>

            <div class="bank-info">
              <div class="info-item" v-if="Number(bank.type) !== 0">
                <span class="label">{{ t('ME.BANK.BANK_NAME') }}:</span>
                <span class="value">{{ bank.bankName }}</span>
              </div>

              <div class="info-item" v-if="Number(bank.type) !== 0">
                <span class="label">{{ t('ME.BANK.ACCOUNT_NUMBER') }}:</span>
                <span class="value">{{ bank.accountNo }}</span>
              </div>

              <div class="info-item" v-if="Number(bank.type) !== 0">
                <span class="label">{{ t('ME.BANK.ACCOUNT_NAME') }}:</span>
                <span class="value">{{ bank.accountName }}</span>
              </div>

              <div class="info-item currency-address" v-if="Number(bank.type) !== 1">
                <span class="label">{{ t('ME.BANK.DIGITAL_CURRENCY_ADDRESS') }}:</span>
                <span class="value">{{ bank.usdtUrl }}</span>
              </div>

              <div class="info-item">
                <span class="label">{{ t('ME.BANK.STATUS') }}</span>
                <span class="value">{{
                  Number(bank.state) === BANK_STATE.ENABLED
                    ? t('ME.BANK.STATUS_TEXT.ENABLED')
                    : t('ME.BANK.STATUS_TEXT.DISABLE')
                }}</span>
              </div>
            </div>
          </div>
          <!-- 加载更多指示器 -->
          <load-more
            :loading="loadingMore"
            :has-more="hasMore"
            :on-load="handleLoadMore"
            :is-show-no-more="false"
          />
        </div>
      </div>
      <!-- 添加银行卡按钮 -->
      <van-button block type="primary" class="add-bank-btn" @click="handleAddBank">
        {{ t('ME.BANK.ADD_BANK_BTN') }}
      </van-button>
    </sub-page-layout>

    <!-- 添加确认对话框 -->
    <info-dialog
      v-model="dialogVisible"
      :title="t('ME.BANK.DIALOG.TITLE')"
      :message="t('ME.BANK.DISABLE_CONFIRM')"
      type="short"
      :height="200"
      :show-actions="true"
      :actionable="true"
      :confirm-text="t('ME.BANK.DIALOG.CONFIRM')"
      :cancel-text="t('ME.BANK.DIALOG.CANCEL')"
      :loading="dialogLoading"
      @confirm="handleConfirmDisable"
      @cancel="handleCancelDisable"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, computed, onActivated, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ROUTES } from '@/constants/routes'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import LoadMore from '@/components/common/LoadMore.vue'
import InfoDialog from '@/components/common/InfoDialog.vue'
import { BANK_STATE } from '@/constants/enums'
import { useBankAccountListStore } from '@/stores/bank-account-list'
import { useCurrencyTypeStore } from '@/stores/currency-type'
import { updateBankAccountApi } from '@/server/api/update-bank-account'
import { showToast } from 'vant'
import { storeToRefs } from 'pinia'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const bankAccountListStore = useBankAccountListStore()
const currencyTypeStore = useCurrencyTypeStore()
const { loading: bankLoading } = storeToRefs(bankAccountListStore)

const bankList = ref([])
const dataCount = ref(0)
const loadingMore = ref(false)
const currentPage = ref(1)
const pageSize = ref(5)
const dialogVisible = ref(false)
const currentBank = ref(null)
const dialogLoading = ref(false)

// 计算属性：是否显示无数据状态
const noListData = computed(() => {
  return bankList.value.length === 0 && !bankLoading.value
})

// 是否有更多数据
const hasMore = computed(() => {
  return bankList.value.length < dataCount.value
})

// 获取银行账户列表
const fetchBankList = async (isLoadMore = false) => {
  try {
    if (isLoadMore) {
      loadingMore.value = true
    }
    const result = await bankAccountListStore.fetchBankAccountList({
      page: currentPage.value,
      limit: pageSize.value
    })

    // 更新总数据条数
    dataCount.value = result.dataCount

    // 处理数据，设置初始状态
    const newData = result.data.map(bank => ({
      ...bank,
      switching: false
    }))

    // 处理数据合并
    if (isLoadMore) {
      bankList.value = [...bankList.value, ...newData]
    } else {
      bankList.value = newData
    }
  } finally {
    if (isLoadMore) {
      loadingMore.value = false
    }
  }
}

// 加载更多数据
const handleLoadMore = async () => {
  if (loadingMore.value || !hasMore.value) return

  currentPage.value++
  await fetchBankList(true)
}

// 处理开关状态变化
const handleSwitchChange = async bank => {
  // 如果是要禁用银行卡，显示确认对话框
  if (Number(bank.state) === BANK_STATE.ENABLED) {
    currentBank.value = bank
    dialogVisible.value = true
    return
  }

  // 启用银行卡直接处理
  await updateBankState(bank, BANK_STATE.ENABLED)
}

// 更新银行卡状态
const updateBankState = async (bank, newState) => {
  bank.switching = true
  try {
    await updateBankAccountApi({
      id: bank.id,
      state: newState
    })

    // 重置页码并重新获取列表数据
    currentPage.value = 1
    await fetchBankList()
  } catch (error) {
    console.error('Failed to update bank state:', error)
    showToast(t('ME.BANK.MESSAGES.ERROR.UPDATE_STATE_FAILED'))
  } finally {
    bank.switching = false
  }
}

// 确认禁用银行卡
const handleConfirmDisable = async () => {
  if (!currentBank.value) return

  dialogLoading.value = true
  try {
    await updateBankState(currentBank.value, BANK_STATE.DISABLED)
    currentBank.value = null
    dialogVisible.value = false
  } finally {
    dialogLoading.value = false
  }
}

// 取消禁用银行卡
const handleCancelDisable = () => {
  currentBank.value = null
  dialogVisible.value = false
}

// 添加银行卡
const handleAddBank = () => {
  router.push({ name: ROUTES.ADD_BANK })
}

// 初始化数据
const initData = async () => {
  currentPage.value = 1
  await Promise.all([fetchBankList(), currencyTypeStore.fetchCurrencyTypeList()])
}

onMounted(() => {
  initData()
})

// 组件激活时重新获取列表数据
onActivated(() => {
  // 重置页码并重新获取列表
  currentPage.value = 1
  fetchBankList()
})

// 监听路由变化
watch(
  () => route.name,
  newRouteName => {
    // 当路由切换回bank时刷新列表
    if (newRouteName === ROUTES.BANK) {
      currentPage.value = 1
      fetchBankList()
    }
  }
)
</script>

<style lang="scss" scoped>
.bank {
  position: relative;
  height: 100%;

  .bank-content-container {
    height: calc(100% - var(--van-nav-bar-height) - 60px);
    margin: 10px 20px 25px;
    overflow: hidden;

    .bank-card-list {
      display: flex;
      flex-direction: column;
      gap: 25px;
      height: 100%;
      padding: 20px 10px 25px;
      background: rgb(255 255 255 / 6%);
      border-radius: 12px;
      overflow: hidden auto;
    }

    .bank-card {
      position: relative;
      display: flex;
      flex-direction: column;
      width: 100%;
      padding: 20px 8px 16px;
      background: $bg-dark-3;
      border-radius: 12px;

      .bank-card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin: 0 0 20px 8px;

        .account-type {
          display: flex;
          gap: 10px;

          .label {
            color: $text-gray-2;
            font-size: 14px;
          }

          .value {
            color: $text-white-0;
            font-size: 14px;
          }
        }

        .switch-btn {
          margin-right: 8px;
        }
      }

      .bank-info {
        .info-item {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-items: left;
          margin-bottom: 16px;
          height: 62px;
          padding: 8px 16px;
          background: rgb(255 255 255 / 10%);
          border-radius: 8px;

          &:last-child {
            margin-bottom: 0;
          }

          &.currency-address {
            height: auto;
            min-height: 62px;
          }

          .label {
            color: $text-gray-2;
            font-size: 14px;
          }

          .value {
            color: $text-white-0;
            font-family: $font-family-bold;
            font-size: 14px;
            word-break: break-all;
          }
        }
      }
    }
  }

  .add-bank-btn {
    width: calc(100% - 60px);
    margin: 25px 30px;
    border-radius: 10px;
  }
}
</style>
