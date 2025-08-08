<template>
  <div class="page-container">
    <div class="page-title">
      <span>{{ $t('PC.MENU.FUND_WITHDRAW') }}</span>
    </div>
    <div class="page-content">
      <el-form
        ref="formRef"
        size="large"
        :model="formData"
        :rules="rules"
        label-width="auto"
        label-position="top"
        class="form-con"
      >
        <el-form-item :label="t('PC.PROP_TRADER.FUND.WITHDRAW.account')" prop="withdrawAccountId">
          <!-- 账户类型 -->
          <el-select
            v-model="formData.withdrawAccountId"
            clearable
            :placeholder="t('PC.PROP_TRADER.FUND.WITHDRAW.account')"
            popper-class="withdraw-select"
            @change="handleWithdrawAccountChange"
          >
            <el-option
              v-for="option in accountList"
              :key="option.id"
              :label="option.type === 0 ? option.usdtUrl : option.accountNo"
              :value="option.id"
              :disabled="option.state === 0"
              class="withdraw-option"
            >
              <div>
                <div class="option-header">
                  <span class="header-tag">{{ option.typeStr }}</span>
                  <span v-if="option.type === 1">{{ option.bankName }}</span>
                </div>
                <div class="header-account">
                  {{ option.type === 0 ? option.usdtUrl : option.accountNo }}
                </div>
              </div>
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item :label="t('PC.PROP_TRADER.FUND.DEPOSIT.usdtAmount')" prop="usdtAmount">
          <div style="display: flex; align-items: center; width: 100%">
            <!-- 账户类型 -->
            <el-input-number
              v-model="formData.usdtAmount"
              style="flex: 1"
              controls-position="right"
              :placeholder="t('PC.PROP_TRADER.FUND.DEPOSIT.usdtAmount')"
            />
            <span style="margin-left: 5px">USD</span>
          </div>
        </el-form-item>
        <div
          v-el-loading="{
            show: actualAmountLoading,
            height: '100%',
            background: 'rgba(0, 0, 0, 0.3)'
          }"
          class="real-amount"
        >
          <div :style="{ lineHeight: '40px', marginBottom: 8 }">
            {{ $t('PC.PROP_TRADER.FUND.DEPOSIT.exchangeRate') }}
          </div>
          <div style="margin-bottom: 24px">{{ currencyData?.exchangeRate || 1 }}</div>
          <div :style="{ lineHeight: '40px', marginBottom: 8 }">
            {{ $t('PC.PROP_TRADER.FUND.DEPOSIT.realAmount') }}
          </div>
          <div style="margin-bottom: 24px">
            {{ actualAmount || '--' }} {{ currencyData?.currencyStr }}
          </div>
          <div v-if="withdrawFee > 0" style="color: var(--el-color-error); margin-bottom: 24px">
            {{ t('ADD_WITHDRAW_FUNDS.WITHDRAW_FEE', { withdrawFee }) }}
          </div>
        </div>
        <el-form-item :label="' '">
          <el-button @click="handleReset()">{{ $t('BUTTONS.RESET') }}</el-button>
          <el-button type="primary" :loading="saveLoading" @click="handleSave()">
            {{ $t('BUTTONS.SUBMIT') }}
          </el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { getWithdrawAccountFilterListApi } from '@/server/api/withdraw-account-filter-list'
import { ElMessageBox, ElMessage } from 'element-plus'
import { useI18n } from 'vue-i18n'
import { useActualAmountStore } from '@/stores/actual-amount'
import { useCurrentUserInfoStore } from '@/stores/get-current-user-info'
import { storeToRefs } from 'pinia'
import { withdrawFundsApi } from '@/server/api/withdraw-funds'
import { getWithdrawalFeeApi } from '@/server/api/withdraw-fee'

const { t } = useI18n()
const accountList = ref([])
const router = useRouter()
const withdrawFee = ref(0)
const initAccount = async () => {
  try {
    const { data } = await getWithdrawAccountFilterListApi()

    if (!data?.length) {
      ElMessageBox.alert(t('PC.PROP_TRADER.FUND.WITHDRAW.TIP'), 'TIP', {
        confirmButtonText: t('PC.PROP_TRADER.FUND.WITHDRAW.goBind'),
        callback: () => {
          router.push({
            name: ROUTES.PC.PROP_TRADER_INFO_PC,
            query: {
              type: 'bank'
            }
          })
        }
      })
      return
    }
    accountList.value = data || []
    // 获取提现手续费
    try {
      const res = await getWithdrawalFeeApi()
      withdrawFee.value = res?.data?.fee ?? 0
    } catch (error) {
      withdrawFee.value = 0
    }
  } catch (e) {}
}
initAccount()

const formRef = ref()

const formData = ref({
  withdrawAccountId: null,
  usdtAmount: null
})
const rules = ref({
  usdtAmount: [
    {
      type: 'number',
      required: true,
      trigger: ['blur', 'change'],
      message: t('PC.PROP_TRADER.FUND.DEPOSIT.usdtAmount')
    }
  ],
  withdrawAccountId: [
    {
      required: true,
      trigger: ['blur', 'change'],
      message: t('PC.PROP_TRADER.FUND.WITHDRAW.account')
    }
  ]
})

const currencyData = ref({})
const handleWithdrawAccountChange = async () => {
  currencyData.value = accountList.value.find(item => item.id === formData.value.withdrawAccountId)
}

const actualAmountStore = useActualAmountStore()
const { actualAmount, loading: actualAmountLoading } = storeToRefs(actualAmountStore)

watch([() => currencyData.value?.currency, () => formData.value.usdtAmount], () => {
  if (
    (currencyData.value?.currency === 0 || currencyData.value?.currency) &&
    formData.value.usdtAmount
  ) {
    actualAmountStore.fetchActualAmount({
      currency: currencyData.value?.currency,
      amount: formData.value.usdtAmount + '',
      type: 0
    })
  }
})

const handleReset = () => {
  formRef.value.resetFields()
}

// 保存修改
const userStore = useCurrentUserInfoStore()
const saveLoading = ref(false)
const handleSave = async () => {
  const v = await formRef.value.validate()
  if (!v) return false

  try {
    saveLoading.value = true
    localStorage.setItem('pages.deposit.html', '')
    const { code, data } = await withdrawFundsApi({
      ...formData.value,
      currency: currencyData.value?.currency || 0
    })
    if (code !== '0000') return
    ElMessage.success(t('PC.PROP_TRADER.FUND.DEPOSIT.success'))
    formRef.value.resetFields()
    userStore.getUserInfo()
  } catch (error) {
    ElMessage.error(error.message)
  } finally {
    saveLoading.value = false
  }
}
</script>

<style lang="scss" scoped>
.page-container {
  padding: 30px;

  .page-title {
    display: flex;
    align-items: center;
    margin-bottom: 16px;
  }
}

.option-header {
  display: flex;
  align-items: center;

  .header-tag {
    padding: 2px 5px;
    font-size: 12px;
    opacity: 0.5;
    background-color: #e9e9e9;
    border-radius: 4px;
  }
}

.header-account {
  margin: 5px 0;
  font-size: 16px;
  font-weight: bold;
}

.form-con {
  max-width: 500px;
  margin: 0 auto;
}

.withdraw-option {
  height: auto;
  min-height: 32px;
  padding: 8px 16px;
  line-height: 1.2;
}
</style>
