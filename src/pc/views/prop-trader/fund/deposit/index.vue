<template>
  <div class="page-container">
    <div class="page-title">
      <span>{{ $t('PC.MENU.FUND_DEPOSIT') }}</span>

      <span
        @click="dialogVisible = true"
        style="margin-left: 5px; margin-top: 2px; cursor: pointer"
      >
        <el-icon><InfoFilled /> </el-icon>
      </span>

      <el-dialog v-model="dialogVisible" title="" width="1000">
        <div v-html="`<div>${$t('PC.PROP_TRADER.FUND.DEPOSIT_PAGE_TITLE')}</div>`"></div>
        <template #footer> </template>
      </el-dialog>
    </div>
    <div class="page-content">
      <FormItem v-if="currency" :data="currency" :getImgList="getImgList" @choose="handleChoose" />
      <ChooseItem v-show="!currency" :getImgList="getImgList" @choose="handleChoose" />
    </div>
  </div>
</template>

<script setup>
import { InfoFilled } from '@element-plus/icons-vue'
import usdtlogo from '@/pc/assets/images/deposit/usdtlogo.png'
import easypaisa from '@/pc/assets/images/deposit/easypaisa.png'
import JazzCash from '@/pc/assets/images/deposit/JazzCash_logo.png'
import paytm from '@/pc/assets/images/deposit/paytm.png'
import phonePe from '@/pc/assets/images/deposit/phonePe.png'
import imobile from '@/pc/assets/images/deposit/imobile[ay.png'
import googlepay from '@/pc/assets/images/deposit/googlepay.png'
import FPX from '@/pc/assets/images/deposit/Logo-FPX.png'
import IDR from '@/pc/assets/images/deposit/Logo-IDR.png'
import VND from '@/pc/assets/images/deposit/Logo-VND.png'
import Perfect from '@/pc/assets/images/deposit/Logo-Perfect.png'
import VISA from '@/pc/assets/images/deposit/Logo-VISA.png'
import THB from '@/pc/assets/images/deposit/Logo-THB.png'
import local from '@/pc/assets/images/deposit/local.png'
import ChooseItem from './Choose.vue'
import FormItem from './FormItem.vue'
const dialogVisible = ref(false)

const getImgList = currency => {
  if (!currency && currency !== 0) return []
  return [
    {
      key: 0,
      img: usdtlogo
    },
    {
      key: 1,
      img: easypaisa
    },
    {
      key: 1,
      img: JazzCash
    },
    {
      key: 2,
      img: paytm
    },
    {
      key: 2,
      img: phonePe
    },
    {
      key: 2,
      img: imobile
    },
    {
      key: 2,
      img: googlepay
    },
    {
      key: 3,
      img: FPX
    },
    {
      key: 4,
      img: IDR
    },
    {
      key: 5,
      img: VND
    },
    {
      key: 7,
      img: Perfect
    },
    {
      key: 8,
      img: VISA
    },
    {
      key: 11,
      img: THB
    },
    {
      key: 99,
      img: local
    }
  ].filter(item => item.key === currency)
}

const currency = ref(null)
const handleChoose = item => {
  currency.value = item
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
</style>
