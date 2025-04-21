<template>
  <div
    class="account-selector"
    data-v-option-group-2
    v-option-group="{
      value: selectedBalance,
      onChange: handleAccountChange,
      showSelectedIcon: true
    }"
  >
    <div
      v-for="balance in accountBalances"
      :key="balance"
      class="account-option"
      :class="{
        active: selectedBalance === balance
        // selected: selectedBalance === balance
      }"
      :data-option="balance"
    >
      <div class="amount">${{ formatNumber(balance) }}</div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { usePayLaterStore } from '@/stores/pay-later'

const payLaterStore = usePayLaterStore()

// 获取所有可用的账户金额
const accountBalances = computed(() => {
  return payLaterStore.payLaterData.accountBalances || []
})

// 当前选中的账户规模
const selectedBalance = computed({
  get: () => payLaterStore.payLaterData.selectedAccountSize,
  set: value => payLaterStore.setSelectedAccountSize(value)
})

// 格式化数字，添加千位分隔符
const formatNumber = num => {
  return num ? num.toLocaleString() : '0'
}

// 检查账户是否已领取（已领取的账户显示"Done"样式）
const isAccountReceived = balance => {
  const { accountSizeList, accountBalance } = payLaterStore.payLaterData
  if (balance === accountBalance) {
    return payLaterStore.payLaterData.userClaimState === payLaterStore.USER_CLAIM_STATE.RECEIVED
  }
  return !accountSizeList.includes(balance)
}

// 检查账户是否可用
const isAccountAvailable = balance => {
  const { accountSizeList, accountBalance } = payLaterStore.payLaterData
  return accountSizeList.includes(balance) || balance === accountBalance
}

// 处理账户变更
const handleAccountChange = balance => {
  selectedBalance.value = Number(balance)
}
</script>

<style lang="scss" scoped>
.account-selector {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin: 30px 0 -15px;

  .account-option {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 102px;
    height: 40px;
    background-color: #fff;
    border-radius: 4px;
    color: #0c1d4d;
    cursor: pointer;
    border: 1px solid #fff;
    transition: all 0.2s ease;

    &:active {
      transform: scale(1);
      opacity: 1;
      transition: none;

      .amount {
        color: #e25828;
        font-weight: 600;
      }
    }

    // &.selected {
    //   border-color: #1340c2;
    //   background-color: #e6edff;
    //   color: #1340c2;
    // }

    // &.done {
    //   background-color: #f0f0f0;
    //   color: #777;
    // }

    // &.disabled {
    //   opacity: 0.6;
    //   cursor: not-allowed;
    // }

    @media (hover: hover) {
      &:hover {
        transform: scale(1);
        opacity: 1;
      }
    }

    &:hover {
      border: 1px solid #e25828;
      transform: scale(1);
      opacity: 1;
    }

    .amount {
      font-size: 14px;
      font-weight: 500;
      line-height: normal;
    }
  }
}
</style>
