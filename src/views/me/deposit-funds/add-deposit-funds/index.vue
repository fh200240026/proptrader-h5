<template>
  <div class="add-deposit-funds">
    <sub-page-layout :title="t('ADD_DEPOSIT_FUNDS.TITLE')">
      <div class="add-deposit-funds-content-container" ref="keepScrollWrapper">
        <!-- 入金选项列表 -->
        <div class="deposit-list" v-pseudo-class:before="'gradient-bg-header'" v-loading="loading">
          <div
            v-for="option in visibleOptions"
            :key="option.key"
            class="deposit-option"
            v-touch
            v-pseudo-class:before="'gradient-border-3_2'"
            @click="handleSelectOption(option)"
          >
            <div class="option-content">
              <div class="option-icons">
                <template v-for="icon in getIconsByType(option.currency)" :key="icon.key">
                  <img
                    class="option-icon"
                    :class="{
                      'fpx-logo': option.currency === 3,
                      'etb-logo': option.currency === 19
                    }"
                    :src="icon.img"
                    :alt="option.currencyName"
                  />
                </template>
              </div>
              <span class="option-name">{{ option.currencyName }}</span>
            </div>
          </div>

          <!-- 展开更多选项 -->
          <!-- <div
            v-if="depositOptions.length > 2"
            class="show-more"
            :class="{ disabled: toggleExpandLoading }"
            @click="toggleExpand"
          >
            <div class="text">
              {{ expanded ? t('ACCOUNT.SHOW_LESS') : t('ACCOUNT.SHOW_ALL') }}
              <img :src="iconZhankai" :class="{ expanded }" alt="expand" />
            </div>
          </div> -->
        </div>
      </div>
    </sub-page-layout>
  </div>
</template>

<script setup name="AddDepositFunds">
import { ref, computed, onMounted, onActivated, watch, getCurrentInstance } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import { ROUTES } from '@/constants/routes'
import { useCurrencyTypeStore } from '@/stores/currency-type'
import iconZhankai from '@/assets/images/icon_zhankai@2x.png'
import { useCurrentUserInfoStore } from '@/stores/get-current-user-info'
import { useKeepAliveViews } from '@/composables/useKeepAliveViews'

// 导入所有支付方式图标
import usdtLogo from '@/assets/images/deposit/usdtlogo.png'
import easyPaisaLogo from '@/assets/images/deposit/easypaisa.png'
import jazzCashLogo from '@/assets/images/deposit/JazzCash_logo.png'
import paytmLogo from '@/assets/images/deposit/paytm.png'
import phonePeLogo from '@/assets/images/deposit/phonePe.png'
import iMobilePayLogo from '@/assets/images/deposit/imobile[ay.png'
import googlePayLogo from '@/assets/images/deposit/googlepay.png'
// import fpxLogo from '@/assets/images/deposit/Logo-FPX.png'
import fpxLogo from '@/assets/images/payment-methods-FPX@2x.png'
import idrLogo from '@/assets/images/deposit/Logo-IDR.png'
import vndLogo from '@/assets/images/deposit/Logo-VND.png'
import perfectLogo from '@/assets/images/deposit/Logo-Perfect.png'
import visaLogo from '@/assets/images/deposit/Logo-VISA.png'
import thbLogo from '@/assets/images/deposit/Logo-THB.png'
import localLogo from '@/assets/images/deposit/local.png'
import paypalLogo from '@/assets/images/deposit/paypal.png'
import egpLogo from '@/assets/images/payment-methods-egp.png'
import phpLogo from '@/assets/images/payment-methods-php.png'
import mxnLogo from '@/assets/images/payment-methods-mxn.png'
import airteltigoLogo from '@/assets/images/payment-methods-airteltigo.png'
import mtnLogo from '@/assets/images/payment-methods-mtn.png'
import telecelLogo from '@/assets/images/payment-methods-telecel.png'
import ngnLogo from '@/assets/images/payment-methods-NGN@2x.png'
import bkashLogo from '@/assets/images/payment-methods-bkash.png'
import nagadLogo from '@/assets/images/payment-methods-nagad.png'
import etbLogo from '@/assets/images/payment-methods-etb.png'

const router = useRouter()
const route = useRoute()
const currencyTypeStore = useCurrencyTypeStore()
const currentUserInfoStore = useCurrentUserInfoStore()
const { currencyTypeList, loading } = storeToRefs(currencyTypeStore)
const { userInfo } = storeToRefs(currentUserInfoStore)
import { useKeepScroll } from '@/composables/useKeepScroll'
const { t } = useI18n()

const expanded = ref(true)
const toggleExpandLoading = ref(false)
let isFirstMount = true
const { keepScrollWrapper } = useKeepScroll()
const { removeFromKeepAlive, keepAliveViews } = useKeepAliveViews()

// 币种图标映射配置
const CURRENCY_ICONS = {
  0: [{ key: 0, img: usdtLogo }], // USDT
  1: [
    // PKR
    { key: 1, img: easyPaisaLogo },
    { key: 1, img: jazzCashLogo }
  ],
  2: [
    // INR
    { key: 2, img: paytmLogo },
    { key: 2, img: phonePeLogo },
    { key: 2, img: iMobilePayLogo },
    { key: 2, img: googlePayLogo }
  ],
  3: [{ key: 3, img: fpxLogo }], // MYR
  4: [{ key: 4, img: idrLogo }], // IDR
  5: [{ key: 5, img: vndLogo }], // VND
  6: [{ key: 6, img: ngnLogo }], // NGN
  7: [{ key: 7, img: perfectLogo }], // Perfect Money
  8: [{ key: 8, img: visaLogo }], // VISA
  11: [{ key: 11, img: thbLogo }], // THB
  13: [{ key: 13, img: paypalLogo }], // PayPal
  14: [{ key: 14, img: egpLogo }], // EGP
  16: [{ key: 16, img: phpLogo }], // PHP
  17: [{ key: 17, img: mxnLogo }], // MXN
  15: [
    // BDT - Bangladesh
    { key: 15, img: bkashLogo },
    { key: 15, img: nagadLogo }
  ],
  18: [
    // GHS - Ghana
    { key: 18, img: airteltigoLogo },
    { key: 18, img: mtnLogo },
    { key: 18, img: telecelLogo }
  ],
  19: [{ key: 19, img: etbLogo }], // MXN
  99: [{ key: 99, img: localLogo }] // Local Transfer
}

// 获取币种列表
const fetchCurrencyList = async () => {
  try {
    await currencyTypeStore.fetchCurrencyTypeList({
      type: 1
    })
  } catch (error) {
    console.error('Failed to fetch currency list:', error)
  }
}

// 初始化
const initializeComponent = async () => {
  if (isFirstMount) {
    await fetchCurrencyList()
    isFirstMount = false
  }
}

// 根据币种获取所有图标
const getIconsByType = currency => {
  const icons = CURRENCY_ICONS[currency]
  if (!icons?.length) return [{ key: currency, img: usdtLogo }] // 默认图标
  return icons // 返回所有图标
}

// 计算入金选项列表
const depositOptions = computed(() => {
  if (!currencyTypeList.value?.length) return []

  // 只有当用户国家为2时才添加本地转账选项
  const options = [...currencyTypeList.value]
  // if (userInfo.value?.country === '2') {
  //   const localTransferOption = {
  //     currency: 99,
  //     currencyName: t('ADD_DEPOSIT_FUNDS.OPTIONS.LOCAL_TRANSFER'),
  //     minDepositAmount: 0
  //   }
  //   options.push(localTransferOption)
  // }

  return options
})

// 计算显示的选项
const visibleOptions = computed(() => {
  return expanded.value ? depositOptions.value : depositOptions.value.slice(0, 2)
})

// 处理选项点击
const handleSelectOption = option => {
  console.log(`${option.currencyName} selected`, option)
  if (option.currency === 99) {
    // Local Transfer
    router.push({ name: ROUTES.LOCAL_TRANSFER })
  } else {
    // 存储当前选中的币种信息
    currencyTypeStore.setCurrentCurrency({
      currency: option.currency,
      currencyName: option.currencyName,
      icon: getIconsByType(option.currency)[0].img,
      icons: getIconsByType(option.currency),
      exchangeRate: option.exchangeRate,
      minDepositAmount: option.minDepositAmount
    })
    // 其他选项都跳转到 various-transfer 路由
    router.push({
      name: ROUTES.VARIOUS_TRANSFER,
      params: { currency: option.currency }
    })
  }
}

// 处理展开/收起
const toggleExpand = async () => {
  if (toggleExpandLoading.value) return

  try {
    toggleExpandLoading.value = true
    expanded.value = !expanded.value
  } finally {
    toggleExpandLoading.value = false
  }
}

onMounted(() => {
  console.log('AddDepositFunds onMounted - isFirstMount:', isFirstMount)
  initializeComponent()
})

onActivated(() => {
  console.log('AddDepositFunds onActivated - isFirstMount:', isFirstMount)
  // 只有非首次加载时才重新获取数据
  if (!isFirstMount) {
    fetchCurrencyList()
  }
})
</script>

<style lang="scss" scoped>
.add-deposit-funds {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: $bg-dark-1;

  .add-deposit-funds-content-container {
    height: calc(100% - var(--van-nav-bar-height) + 30px);
    margin: 10px 20px 0;
    overflow: hidden auto;

    .deposit-list {
      min-height: calc(100% - var(--van-nav-bar-height) + 20px);
      margin-bottom: 20px;
      padding: 20px 8px;
      background: $bg-dark-4;
      border-radius: 12px;

      .deposit-option {
        position: relative;
        z-index: 1;
        height: 120px;
        padding: 20px;
        background: rgb(255 252 252 / 8%);
        margin-bottom: 25px;
        cursor: pointer;
        border-radius: 12px;
        will-change: transform;

        .option-content {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          height: 100%;
          gap: 12px;

          .option-icons {
            display: flex;
            gap: 8px;
            align-items: center;

            .option-icon {
              width: 48px;
              height: 48px;
              object-fit: contain;
            }

            .fpx-logo {
              width: 88px;
              height: 48px;
              object-fit: contain;
            }
            .etb-logo {
              width: 88px;
              height: 50px;
              object-fit: contain;
            }
          }

          .option-name {
            color: $text-white-0;
            font-family: $font-family-bold;
            font-size: 15px;
            line-height: 21px;
          }
        }
      }

      .show-more {
        position: relative;
        color: $primary-color-3;
        font-family: $font-family-bold;
        font-size: $font-size-medium;
        text-align: center;
        padding-top: -15px;
        line-height: 18px;
        cursor: pointer;

        &::before,
        &::after {
          content: '';
          position: absolute;
          top: 50%;
          width: 84px;
          height: 1px;
          border-top: 1px dashed rgb(255 255 255 / 20%);
          background-repeat: repeat-x;
          background-size: 8px 1px;
        }

        &::before {
          right: 68%;
        }

        &::after {
          left: 68%;
        }

        .text {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          gap: 4px;

          img {
            width: 16px;
            height: 16px;
            transition: transform 0.3s ease;

            &.expanded {
              transform: rotate(180deg);
            }
          }
        }

        &.disabled {
          opacity: 0.5;
          pointer-events: none;
        }
      }
    }
  }
}
</style>
