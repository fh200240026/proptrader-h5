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
      <el-form-item :label="t('PC.PROP_TRADER.FUND.DEPOSIT.usdtAmount')" prop="type">
        <template #label>
          <div style="display: flex; align-items: center; width: 100%">
            <span>{{ t('PC.PROP_TRADER.FUND.DEPOSIT.usdtAmount') }}</span>
            <el-tooltip
              :content="
                $t('PC.PROP_TRADER.FUND.DEPOSIT.usdtAmountTip') +
                ` ${currencyData?.minDepositAmount} USD`
              "
            >
              <el-icon style="margin-left: 5px"><Warning /></el-icon>
            </el-tooltip>
          </div>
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
    </el-form>
  </div>
</template>

<script setup>
import { ArrowLeftBold, Warning } from '@element-plus/icons-vue'
import { useI18n } from 'vue-i18n'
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

const formRef = ref()

const formData = ref({
  usdtAmount: null
})
const rules = ref({})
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
