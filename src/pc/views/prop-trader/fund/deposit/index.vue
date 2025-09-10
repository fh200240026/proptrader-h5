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
import usdtlogo from '@/assets/images/deposit/usdtlogo.png'
import easypaisa from '@/assets/images/deposit/easypaisa.png'
import JazzCash from '@/assets/images/deposit/JazzCash_logo.png'
import paytm from '@/assets/images/deposit/paytm.png'
import phonePe from '@/assets/images/deposit/phonePe.png'
import imobile from '@/assets/images/deposit/imobile[ay.png'
import googlepay from '@/assets/images/deposit/googlepay.png'
import FPX from '@/assets/images/deposit/Logo-FPX.png'
import IDR from '@/assets/images/deposit/Logo-IDR.png'
import VND from '@/assets/images/deposit/Logo-VND.png'
import Perfect from '@/assets/images/deposit/Logo-Perfect.png'
import VISA from '@/assets/images/deposit/Logo-VISA.png'
import THB from '@/assets/images/deposit/Logo-THB.png'
import local from '@/assets/images/deposit/local.png'
import paypal from '@/assets/images/deposit/paypal.png'
import egp from '@/assets/images/payment-methods-egp.png'
import php from '@/assets/images/payment-methods-php.png'
import mxn from '@/assets/images/payment-methods-mxn.png'
import airteltigo from '@/assets/images/payment-methods-airteltigo.png'
import mtn from '@/assets/images/payment-methods-mtn.png'
import telecel from '@/assets/images/payment-methods-telecel.png'
import bkash from '@/assets/images/payment-methods-bkash.png'
import nagad from '@/assets/images/payment-methods-nagad.png'
import etb from '@/assets/images/payment-methods-etb.png'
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
      key: 13,
      img: paypal
    },
    {
      key: 14,
      img: egp
    },
    {
      key: 16,
      img: php
    },
    {
      key: 17,
      img: mxn
    },
    {
      key: 18,
      img: airteltigo
    },
    {
      key: 18,
      img: mtn
    },
    {
      key: 18,
      img: telecel
    },
    {
      key: 15,
      img: bkash
    },
    {
      key: 15,
      img: nagad
    },
    {
      key: 19,
      img: etb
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
