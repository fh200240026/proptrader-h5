<template>
  <div class="wallet-card">
    <div class="title">{{ t('ME.WALLET_CARD.TITLE') }}</div>
    <div class="balance">{{ balanceStore.balance?.walletBalance || 0 }}</div>
    <div class="actions">
      <van-button class="action-btn withdraw" :loading="withdrawLoading" @click="handleWithdraw">
        {{ t('ME.WALLET_CARD.BUTTONS.WITHDRAW') }}
      </van-button>
      <van-button class="action-btn deposit" :loading="depositLoading" @click="handleDeposit">
        {{ t('ME.WALLET_CARD.BUTTONS.DEPOSIT') }}
      </van-button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onActivated, onDeactivated } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useBalanceStore } from '@/stores/get-balance'
import { ROUTES } from '@/constants/routes'
import bgWalletBalance from '@images/bg_wallet balance@2x.png'

const router = useRouter()
const balanceStore = useBalanceStore()
const { t } = useI18n()
const withdrawLoading = ref(false)
const depositLoading = ref(false)
let isFirstMount = true

// 获取余额数据
const fetchBalance = async () => {
  try {
    await balanceStore.getBalance()
  } catch (error) {
    console.error('Failed to get balance:', error)
  }
}

// 初始化
const initializeComponent = async () => {
  if (isFirstMount) {
    await fetchBalance()
    isFirstMount = false
  }
}

onMounted(() => {
  console.log('WalletCard onMounted - isFirstMount:', isFirstMount)
  initializeComponent()
})

onActivated(() => {
  console.log('WalletCard onActivated - isFirstMount:', isFirstMount)
  // 只有非首次加载时才重新获取数据
  if (!isFirstMount) {
    fetchBalance()
  }
})

onDeactivated(() => {
  console.log('WalletCard onDeactivated')
  // 重置 loading 状态
  withdrawLoading.value = false
  depositLoading.value = false
})

const handleWithdraw = async () => {
  withdrawLoading.value = true
  try {
    router.push({ name: ROUTES.WITHDRAW_FUNDS })
  } finally {
    withdrawLoading.value = false
  }
}

const handleDeposit = async () => {
  depositLoading.value = true
  try {
    router.push({ name: ROUTES.DEPOSIT_FUNDS })
  } finally {
    depositLoading.value = false
  }
}
</script>

<style lang="scss" scoped>
.wallet-card {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 335px;

  // max-width: 335px;
  // width: 100%;
  height: 162px;
  padding: 20px;

  // background: url('@images/bg_wallet balance@2x.png') no-repeat center/cover;
  background: linear-gradient(116deg, #064854 0%, #e25728 49%, #064854 100%);
  filter: blur(0);
  text-align: center;
  border-radius: 12px;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    padding: 1px;
    background: linear-gradient(120deg, #fff 11%, #e25728 100%);
    border-radius: 12px;
    mask:
      linear-gradient(#fff 0 0) content-box,
      linear-gradient(#fff 0 0);
    mask-composite: exclude;
    pointer-events: none;
  }

  .title {
    margin-top: 20px;
    color: $text-white-0;
    font-family: $font-family-bold;
    font-size: 18px;
    line-height: 22px;
  }

  .balance {
    margin: 10px 0 20px;
    color: $text-white-0;
    font-family: $font-family-bold;
    font-size: 34px;
    line-height: 34px;
  }

  .actions {
    display: flex;
    justify-content: center;
    gap: 12px;
    margin-bottom: 20px;

    .action-btn {
      width: 142px;
      height: 36px;
      font-size: 13px;
      font-weight: bold;
      line-height: 20px;
      border-radius: 10px;

      &.withdraw {
        background: rgb(255 255 255 / 20%);
        color: $text-white-0;
        border: 0.5px solid #fff;
      }

      &.deposit {
        background: $bg-white-0;
        color: $primary-color;
        border: 0.5px solid #fff;
      }
    }
  }
}
</style>
