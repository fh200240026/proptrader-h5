<template>
  <div class="pay-out">
    <router-view v-slot="{ Component }">
      <keep-alive>
        <component :is="Component" />
      </keep-alive>
    </router-view>

    <sub-page-layout :title="t('ME.PAY_OUT.TITLE')" v-if="$route.name === ROUTES.PAY_OUT">
      <div class="pay-out-content-container">
        <div class="pay-out-content" v-pseudo-class:before="'gradient-bg-header'">
          <!-- 说明文本 -->
          <div class="description-box">
            <p class="description">
              {{ t('ME.PAY_OUT.DESCRIPTION') }}
            </p>
          </div>

          <!-- 注意事项 -->
          <div class="note-section" v-pseudo-class:before="'gradient-border-2'">
            <div class="note-title">{{ t('ME.PAY_OUT.NOTE_TITLE') }}</div>
            <div class="note-mark">{{ t('ME.PAY_OUT.NOTE') }}</div>
            <div class="note-list">
              <div class="note-item">1.{{ t('ME.PAY_OUT.NOTE_1') }}</div>
              <div class="note-item">2.{{ t('ME.PAY_OUT.NOTE_2') }}</div>
              <div class="note-item">3.{{ t('ME.PAY_OUT.NOTE_3') }}</div>
              <div class="note-item">4.{{ t('ME.PAY_OUT.NOTE_4') }}</div>
            </div>
          </div>

          <!-- 交易账户选择 -->
          <div class="prop-trader-account" v-loading="loading">
            <div class="section-title">
              <span class="required">*</span>
              {{ t('ME.PAY_OUT.PROP_TRADER_ACCOUNT') }}
            </div>
            <van-field
              v-model="selectedAccount.login"
              readonly
              clickable
              :placeholder="t('ME.PAY_OUT.SELECT_ACCOUNT')"
              @click="showAccountPicker = true"
            >
              <template #right-icon>
                <van-icon name="arrow-down" color="#fff" size="14" />
              </template>
            </van-field>
          </div>

          <!-- 可用金额展示 -->
          <div class="available-cash" v-if="selectedAccount.login">
            <div class="label">{{ t('ME.PAY_OUT.AVAILABLE_CASH') }}</div>
            <div class="amount">{{ selectedAccount.amount || '-' }}</div>
          </div>

          <!-- 账户不可提款时显示提款条件 -->
          <div class="account-status" v-if="selectedAccount.login">
            <div class="status-message" v-if="!isAccountAvailableForPayout">
              <div class="error-message">
                <img :src="notPassIcon" alt="not-pass" class="error-icon" />
                {{ t('ME.PAY_OUT.ACCOUNT_NOT_AVAILABLE') }}
              </div>
              <div class="reason-title">
                {{ t('ME.PAY_OUT.REASON') }}
              </div>
              <div class="payout-conditions-container">
                <payout-conditions
                  :payout-conditions="selectedAccount.payoutRequirementVO"
                  :hide-title="true"
                />
              </div>
            </div>
            <div class="status-message success" v-else>
              <div class="success-message">
                <img :src="passIcon" alt="pass" class="success-icon" />
                {{ t('ME.PAY_OUT.ACCOUNT_AVAILABLE') }}
              </div>
            </div>
          </div>
        </div>
        <!-- 提交按钮 -->
        <van-button
          class="submit-btn"
          block
          :loading="submitLoading"
          :disabled="!selectedAccount.login || !isAccountAvailableForPayout"
          @click="handleSubmit"
        >
          {{ t('ME.PAY_OUT.SUBMIT') }}
        </van-button>
      </div>
    </sub-page-layout>

    <!-- 账户选择器 -->
    <bottom-action-sheet
      v-model="showAccountPicker"
      :title="t('ME.PAY_OUT.SELECT_ACCOUNT')"
      :options="accountOptions"
      :selected-value="selectedAccount.login"
      @select="onAccountSelect"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { showToast } from 'vant'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import BottomActionSheet from '@/components/common/BottomActionSheet.vue'
import PayoutConditions from '@/views/account/detail/components/PayoutConditions.vue'
import { WITHDRAW_TYPE } from '@/constants/enums'
import { ROUTES } from '@/constants/routes'
import { withdrawablePropAccountApi } from '@/server/api/withdrawable-prop-account'
import { withdrawApi } from '@/server/api/withdraw'

const router = useRouter()
const { t } = useI18n()
const loading = ref(false)
const selectedAccount = ref({})
const showAccountPicker = ref(false)
const submitLoading = ref(false)
const accountList = ref([])

// 图标资源
const passIcon = new URL('@/assets/images/icon_pass@2x.png', import.meta.url).href
const notPassIcon = new URL('@/assets/images/icon_no@2x.png', import.meta.url).href

// 转换账户列表为选择器选项格式
const accountOptions = computed(() => {
  return accountList.value.map(account => ({
    label: account.login,
    value: account.login,
    raw: account
  }))
})

// 判断当前账户是否可以提款
const isAccountAvailableForPayout = computed(() => {
  const account = selectedAccount.value
  if (!account || !account.login) return false

  // 如果payoutRequirementVO为空，账户可提款
  if (!account.payoutRequirementVO) return true

  const {
    safetyCushionSummary = false,
    maxLossOverMaxProfit = true,
    consistencySummary = false
  } = account.payoutRequirementVO || {}

  // 当所有条件都满足时，账户可提款
  return (
    safetyCushionSummary === true && maxLossOverMaxProfit === false && consistencySummary === true
  )
})

// 获取可提现账户列表
const fetchAccounts = async () => {
  loading.value = true
  try {
    const res = await withdrawablePropAccountApi()
    accountList.value = res.data || []
  } catch (error) {
    showToast(error.message || t('ME.PAY_OUT.MESSAGES.ERROR'))
  } finally {
    loading.value = false
  }
}

// 选择账户
const onAccountSelect = option => {
  selectedAccount.value = option.raw
  showAccountPicker.value = false
}

const handleSubmit = async () => {
  if (!selectedAccount.value.login) {
    showToast(t('ME.PAY_OUT.MESSAGES.SELECT_ACCOUNT'))
    return
  }

  if (!isAccountAvailableForPayout.value) {
    showToast(t('ME.PAY_OUT.MESSAGES.ACCOUNT_NOT_AVAILABLE'))
    return
  }

  submitLoading.value = true
  try {
    await withdrawApi({
      type: WITHDRAW_TYPE.REWARD,
      login: selectedAccount.value.login
    })
    showToast(t('ME.PAY_OUT.MESSAGES.SUCCESS'))
    // 提现成功后跳转到详情页
    router.push({ name: ROUTES.PAYOUT_DETAIL })
  } catch (error) {
    showToast(error.message || t('ME.PAY_OUT.MESSAGES.ERROR'))
  } finally {
    submitLoading.value = false
  }
}

onMounted(() => {
  fetchAccounts()
})
</script>

<style lang="scss" scoped>
.pay-out {
  height: 100%;
  background: $bg-dark-1;

  .pay-out-content-container {
    margin: 10px 20px 25px;

    .pay-out-content {
      display: flex;
      flex-direction: column;
      gap: 16px;
      margin-bottom: 25px;
      padding: 20px 10px;

      // background: url('@images/pic_bg_personal-center.png') 100% no-repeat;
      // background-size: 100% 100%;
      background: $bg-dark-4;
      border-radius: 12px;
    }

    .description-box {
      position: relative;
      padding: 4px;
      border-radius: 12px;

      // background: transparent;
      background: #fff;
      border: 2.5px solid #daf3b4;

      &::after {
        position: absolute;
        z-index: 1;
        padding: 1px;
        background: $bg-white-0;
        content: '';
        inset: 4px;
        border-radius: 8px;
      }

      .description {
        position: relative;
        z-index: 2;
        margin: 0;
        padding: 24px 16px;
        color: $text-black-1;
        font-size: 14px;
        line-height: 16px;
        text-align: left;
      }
    }

    .note-section {
      position: relative;
      padding: 16px;
      background: transparent;
      background: $bg-dark-6;
      border-radius: 12px;

      .note-title {
        margin-bottom: 16px;
        font-family: $font-family-bold;
        font-size: 16px;
      }

      .note-mark {
        width: 60px;
        height: 22px;
        background: #feebe7;
        border-radius: 9px;
        margin-bottom: 12px;
        color: $primary-color;
        font-family: $font-family-bold;
        font-size: 14px;
        line-height: 22px;
        text-align: center;
      }

      .note-list {
        .note-item {
          margin-bottom: 2px;
          color: $text-white-0;
          font-size: 13px;
          line-height: 20px;

          &:last-child {
            margin-bottom: 0;
          }
        }
      }
    }

    .prop-trader-account {
      .section-title {
        margin: 0 0 12px 6px;
        color: $text-white-0;
        font-size: 14px;

        .required {
          color: $error-color;
          margin-right: 4px;
        }
      }

      :deep(.van-field) {
        height: 40px;
        background: rgb(255 255 255 / 10%);
        border-radius: 8px;

        .van-field__value {
          line-height: 1;
        }

        .van-field__control {
          color: $text-white-0;
        }

        .van-field__right-icon {
          color: $text-gray-1;
        }
      }
    }

    .available-cash {
      display: flex;

      .label {
        margin-bottom: 0;
        color: $text-white-0;
        font-size: 14px;
      }

      .amount {
        margin-left: 10px;
        color: $text-white-0;
        font-family: $font-family-bold;
        font-size: 14px;
      }
    }

    .account-status {
      .payout-conditions-container {
        margin-left: -25px;

        :deep(.payout-conditions) {
          padding: 0 15px !important;
          background: transparent !important;

          &::before {
            content: '';
            display: none !important;
            background: transparent !important;
          }
        }
      }

      .status-message {
        padding: 0 12px;
        border-radius: 8px;

        .error-message {
          display: flex;
          align-items: center;
          margin-bottom: 10px;
          color: $error-color;
          font-size: 13px;

          .error-icon {
            width: 18px;
            height: 18px;
            color: $error-color;
            margin-right: 8px;
          }
        }

        .reason-title {
          margin-bottom: 10px;
          color: $error-color;
          font-size: 12px;
        }

        &.success {
          .success-message {
            display: flex;
            align-items: center;
            color: #4cd964;
            font-size: 13px;

            .success-icon {
              width: 18px;
              height: 18px;
              color: #4cd964;
              margin-right: 8px;
            }
          }
        }
      }
    }

    .submit-btn {
      height: 44px;
      background: $primary-color;
      color: $text-white-0;
      font-size: 16px;
      border: none;
      border-radius: 10px;

      &:disabled {
        opacity: 0.5;
      }
    }
  }
}
</style>
