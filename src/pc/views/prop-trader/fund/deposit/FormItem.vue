<template>
  <div class="form-item">
    <div class="header-con">
      <el-button link @click="emits('choose', null)">
        <el-icon><ArrowLeftBold /></el-icon>
        {{ $t('PC.PROP_TRADER.FUND.DEPOSIT.BACK') }}
      </el-button>
    </div>
    <div class="info-con">
      <div class="info-item" v-html="infoHtml"></div>
      <div class="img-list">
        <img v-for="item in props.getImgList(currencyData.currency) || []" :src="item.img" alt="" />
      </div>
    </div>
    <!-- PM提交 -->
    <form
      style="display: none"
      action="https://perfectmoney.com/api/step1.asp"
      method="POST"
      target="_blank"
      id="pmForm"
    >
      <input type="hidden" name="PAYEE_ACCOUNT" value="" />
      <input type="hidden" name="PAYEE_NAME" value="" />
      <input type="hidden" name="PAYMENT_ID" value="" />
      <input type="hidden" name="PAYMENT_AMOUNT" value="" />
      <input type="hidden" name="PAYMENT_UNITS" value="" />
      <input type="hidden" name="STATUS_URL" value="" />
      <input type="hidden" name="PAYMENT_URL" value="" />
      <input type="hidden" name="PAYMENT_URL_METHOD" value="" />
      <input type="hidden" name="NOPAYMENT_URL" value="" />
      <input type="hidden" name="NOPAYMENT_URL_METHOD" value="" />
      <input type="hidden" name="SUGGESTED_MEMO" value="" />
      <input type="hidden" name="BAGGAGE_FIELDS" value="" />
      <input type="submit" name="PAYMENT_METHOD" value="" />
    </form>

    <el-form
      ref="formRef"
      size="large"
      :model="formData"
      :rules="rules"
      label-width="auto"
      label-position="top"
      class="form-con"
    >
      <el-form-item :label="t('PC.PROP_TRADER.FUND.DEPOSIT.usdtAmount')" prop="usdtAmount">
        <template #label>
          <span style="display: inline-block">
            <span style="display: flex; align-items: center">
              <span>{{ t('PC.PROP_TRADER.FUND.DEPOSIT.usdtAmount') }}</span>
              <el-tooltip
                :content="
                  $t('PC.PROP_TRADER.FUND.DEPOSIT.usdtAmountTip') +
                  ` ${currencyData?.minDepositAmount} USD`
                "
              >
                <el-icon style="margin-left: 5px"><Warning /></el-icon>
              </el-tooltip>
            </span>
          </span>
        </template>
        <div style="display: flex; align-items: center; width: 100%">
          <!-- 账户类型 -->
          <el-input-number
            v-model="formData.usdtAmount"
            style="flex: 1"
            controls-position="right"
            :min="currencyData?.minDepositAmount || 0"
            :placeholder="
              $t('PC.PROP_TRADER.FUND.DEPOSIT.usdtAmountTip') +
              ` ${currencyData?.minDepositAmount} USD`
            "
          />
          <span style="margin-left: 5px">USD</span>
        </div>
      </el-form-item>
      <el-form-item
        v-if="currencyData?.currency === 5"
        :label="t('PC.PROP_TRADER.FUND.DEPOSIT.bankName')"
        prop="bankCode"
      >
        <!-- 账户类型 -->
        <el-select
          v-model="formData.bankCode"
          clearable
          :placeholder="t('PC.PROP_TRADER.FUND.DEPOSIT.bankName')"
        >
          <el-option
            v-for="option in bankList"
            :key="option.bankCode"
            :label="option.bankName + (option.bankCode ? `(${option.bankCode})` : '')"
            :value="option.bankCode"
          />
        </el-select>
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
        <div style="margin-bottom: 24px">{{ actualAmount || '--' }} {{ currencyStr }}</div>
      </div>
      <el-form-item :label="' '">
        <el-button @click="handleReset()">{{ $t('BUTTONS.RESET') }}</el-button>
        <el-button type="primary" :loading="saveLoading" @click="handleSave()">
          {{ $t('BUTTONS.SUBMIT') }}
        </el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { useCurrentUserInfoStore } from '@/stores/get-current-user-info'
import { ArrowLeftBold, Warning } from '@element-plus/icons-vue'
import { getBankNameListApi } from '@/server/api/get-bank-name-list'
import { depositApi } from '@/server/api/deposit'
import { useI18n } from 'vue-i18n'
import { useActualAmountStore } from '@/stores/actual-amount'
import { storeToRefs } from 'pinia'
import { ElMessage } from 'element-plus'
import { asyncWindowOpen } from '@/utils/window-utils'

const props = defineProps({
  data: {
    type: Object,
    required: true
  },
  getImgList: {
    type: Function,
    required: true
  }
})

const emits = defineEmits(['choose'])

const { t } = useI18n()

const currencyData = computed(() => props.data)

const infoHtml = computed(() => {
  return `<div>${
    currencyData.value?.currency === 99
      ? `<span style="lineHeight: 18px">${t('PC.PROP_TRADER.FUND.DEPOSIT.localTip')}</span>`
      : t('PC.PROP_TRADER.FUND.DEPOSIT.des')
  }</div>`
})

const bankList = ref([])
const initBankList = async () => {
  try {
    const { code, data } = await getBankNameListApi({ currency: 5 })
    if (code !== '0000') return
    bankList.value = data
  } catch (e) {}
}
initBankList()

const formRef = ref()

const formData = ref({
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
  bankCode: [
    {
      required: true,
      trigger: ['blur', 'change'],
      message: t('PC.PROP_TRADER.FUND.DEPOSIT.bankName')
    }
  ]
})

const currencyStr = computed(() => {
  return currencyData.value?.currency && [7, 8].includes(currencyData.value?.currency)
    ? 'USD'
    : currencyData.value?.currencyName || ''
})

const actualAmountStore = useActualAmountStore()
const { actualAmount, loading: actualAmountLoading } = storeToRefs(actualAmountStore)

watch(
  () => formData.value.usdtAmount,
  () => {
    actualAmountStore.fetchActualAmount({
      currency: currencyData.value?.currency,
      amount: formData.value.usdtAmount + '',
      type: 0
    })
  }
)

async function handlePmFinish(values) {
  const dom = document.getElementById('pmForm')
  if (!dom) return
  for (let i in values) {
    const inputDom = dom.querySelector(`input[name="${i}"]`)
    inputDom && (inputDom.value = values[i])
  }

  dom.querySelector(`input[name="PAYMENT_METHOD"]`)?.click?.()

  return new Promise(resolve => {
    setTimeout(() => {
      resolve(true)
    }, 2000)
  })
}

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
    const { code, data } = await depositApi({
      ...formData.value,
      currency: currencyData.value?.currency || 0
    })
    if (code !== '0000') return
    ElMessage.success(t('PC.PROP_TRADER.FUND.DEPOSIT.success'))
    formRef.value.resetFields()

    if (data.type === 0 && data.payLink) {
      const payLink = data.payLink
      if (currencyData.value?.currency == 7) {
        const payLink = data.payLink
        const arr = payLink.split('?')[1].split('&')
        const obj = {}
        arr.forEach(item => {
          const key = item.split('=')[0]
          const value = item.split('=')[1]
          obj[key] = value
        })
        await handlePmFinish(obj)
      } else {
        asyncWindowOpen(payLink)
      }
    } else if (data.type === 1 && data.html) {
      localStorage.setItem('pages.deposit.html', encodeURIComponent(data.html))
      asyncWindowOpen(`/deposit.html`)
    }
    emits('choose', null)
    userStore.getUserInfo()
  } catch (error) {
    ElMessage.error(error.message)
  } finally {
    saveLoading.value = false
  }
}
</script>

<style lang="scss" scoped>
.form-item {
  .info-con {
    margin-top: 20px;
    display: flex;

    .info-item {
      order: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: 32px;
      flex: 1;
    }

    .img-list {
      order: 2;
      display: flex;
      justify-content: center;
      align-items: center;
      margin-bottom: 32px;
      flex-wrap: wrap;
      flex: 1;

      img {
        height: 100px;
        margin: 0 10px;
      }
    }
  }

  .form-con {
    max-width: 500px;
    margin: 0 auto;
  }
}
</style>
