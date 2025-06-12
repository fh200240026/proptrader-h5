<template>
  <div class="request-payout">
    <div class="request-payout-container">
      <!-- 页面标题 -->
      <div class="page-header">
        <h1 class="page-title">
          <el-icon class="title-icon back-icon" @click="handleCancel">
            <svg
              viewBox="64 64 896 896"
              focusable="false"
              width="1em"
              height="1em"
              fill="currentColor"
            >
              <path
                d="M793 242H366v-74c0-6.7-7.7-10.4-12.9-6.3l-142 112a8 8 0 000 12.6l142 112c5.2 4.1 12.9.4 12.9-6.3v-74h415v470H175c-4.4 0-8 3.6-8 8v60c0 4.4 3.6 8 8 8h618c35.3 0 64-28.7 64-64V306c0-35.3-28.7-64-64-64z"
              ></path>
            </svg>
          </el-icon>
          Request a new payout
        </h1>
        <p class="page-description">
          Use this form to request a new payout, we will verify and get in touch with you for
          further advancements
        </p>
      </div>

      <!-- 表单内容 -->
      <div class="form-container">
        <div class="form-card">
          <h2 class="form-title">{{ t('ME.PAY_OUT.TRADING_ACCOUNT') }}</h2>

          <!-- 注意事项 -->
          <div class="note-section">
            <div class="note-title">{{ t('ME.PAY_OUT.NOTE_TITLE') }}</div>
            <div class="note-mark">{{ t('ME.PAY_OUT.NOTE') }}</div>
            <div class="note-list">
              <div class="note-item">1.{{ t('ME.PAY_OUT.NOTE_1') }}</div>
              <div class="note-item">2.{{ t('ME.PAY_OUT.NOTE_2') }}</div>
              <div class="note-item">3.{{ t('ME.PAY_OUT.NOTE_3') }}</div>
              <div class="note-item">4.{{ t('ME.PAY_OUT.NOTE_4') }}</div>
            </div>
          </div>

          <!-- 账户选择 -->
          <div class="account-selection">
            <div class="form-label">
              <span class="required">*</span>
              {{ t('ME.PAY_OUT.PROP_TRADER_ACCOUNT') }}
            </div>
            <el-select
              v-model="selectedAccountLogin"
              :placeholder="t('ME.PAY_OUT.SELECT_ACCOUNT')"
              class="account-select"
              v-loading="loading"
              :disabled="loading"
              clearable
            >
              <el-option
                v-for="account in accountList"
                :key="account.login"
                :label="account.login"
                :value="account.login"
                :disabled="!isAccountEligible(account)"
              >
                <div class="account-option">
                  <span class="account-login">{{ account.login }}</span>
                </div>
              </el-option>
            </el-select>
          </div>

          <!-- 可用金额显示 -->
          <div class="available-cash" v-if="selectedAccount">
            <div class="label">{{ t('ME.PAY_OUT.AVAILABLE_CASH') }}</div>
            <div class="amount">{{ selectedAccount.amount || '-' }}</div>
          </div>

          <!-- 账户状态提示 -->
          <div class="account-status" v-if="selectedAccount">
            <div class="status-message" v-if="!isAccountAvailableForPayout">
              <div class="error-message">
                <el-icon class="error-icon"><WarningFilled /></el-icon>
                {{ t('ME.PAY_OUT.ACCOUNT_NOT_AVAILABLE') }}
              </div>
              <div class="reason-title">{{ t('ME.PAY_OUT.REASON') }}</div>
              <div class="conditions-container">
                <PCPayoutConditions
                  v-if="selectedAccount.payoutRequirementVO"
                  :payout-conditions="selectedAccount.payoutRequirementVO"
                  :hide-title="true"
                />
              </div>
            </div>
            <div class="status-message success" v-else>
              <div class="success-message">
                <el-icon class="success-icon"><CircleCheckFilled /></el-icon>
                {{ t('ME.PAY_OUT.ACCOUNT_AVAILABLE') }}
              </div>
            </div>
          </div>

          <!-- 操作按钮 -->
          <div class="form-actions">
            <el-button size="large" @click="handleCancel">{{ t('BUTTONS.CANCEL') }}</el-button>
            <el-button
              type="primary"
              size="large"
              :loading="submitLoading"
              :disabled="!selectedAccount || !isAccountAvailableForPayout"
              @click="handleSubmit"
            >
              {{ t('BUTTONS.SUBMIT') }}
            </el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { WarningFilled, CircleCheckFilled, CircleCloseFilled } from '@element-plus/icons-vue'
import { WITHDRAW_TYPE } from '@/constants/enums'
import { ROUTES } from '@/constants/routes'
import { withdrawablePropAccountApi } from '@/server/api/withdrawable-prop-account'
import { withdrawApi } from '@/server/api/withdraw'
import PCPayoutConditions from '@/pc/views/prop-trader/accounts-overview/detail/components/PCPayoutConditions.vue'

const router = useRouter()
const { t } = useI18n()

const loading = ref(false)
const submitLoading = ref(false)
const accountList = ref([])
const selectedAccountLogin = ref('')

// 当前选中的账户
const selectedAccount = computed(() => {
  return accountList.value.find(account => account.login === selectedAccountLogin.value)
})

// 判断账户是否有资格提现
const isAccountEligible = account => {
  // 基础检查：账户必须有金额
  return account && account.amount && parseFloat(account.amount) >= 50
}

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
    ElMessage.error(error.message || t('ME.PAY_OUT.MESSAGES.ERROR'))
  } finally {
    loading.value = false
  }
}

// 取消操作
const handleCancel = () => {
  router.back()
}

// 提交提现申请
const handleSubmit = async () => {
  if (!selectedAccount.value) {
    ElMessage.warning(t('ME.PAY_OUT.MESSAGES.SELECT_ACCOUNT'))
    return
  }

  if (!isAccountAvailableForPayout.value) {
    ElMessage.warning(t('ME.PAY_OUT.MESSAGES.ACCOUNT_NOT_AVAILABLE'))
    return
  }

  submitLoading.value = true
  try {
    await withdrawApi({
      type: WITHDRAW_TYPE.REWARD,
      login: selectedAccount.value.login
    })
    ElMessage.success(t('ME.PAY_OUT.MESSAGES.SUCCESS'))
    // 提现成功后返回上一页，并传递刷新标志
    router.push({
      name: ROUTES.PC.PROP_TRADER_PAY_OUT,
      query: { refresh: Date.now() }
    })
  } catch (error) {
    ElMessage.error(error.message || t('ME.PAY_OUT.MESSAGES.ERROR'))
  } finally {
    submitLoading.value = false
  }
}

onMounted(() => {
  fetchAccounts()
})

defineOptions({
  name: 'RequestPayout'
})
</script>

<style lang="scss" scoped>
.request-payout {
  min-height: 100vh;
  background: #f8f9fa;

  .request-payout-container {
    margin: 0 auto;
    padding: 32px 24px;
  }

  .page-header {
    margin-bottom: 32px;

    .page-title {
      display: flex;
      align-items: center;
      margin: 0 0 16px;
      color: #1a1a1a;
      font-size: 32px;
      font-weight: 600;

      .title-icon {
        margin-right: 12px;
        color: $primary-color-pc;
        font-size: 28px;

        &.back-icon {
          cursor: pointer;
          transition: all 0.3s ease;

          &:hover {
            color: #c44721;
            transform: translateX(-2px);
          }
        }
      }
    }

    .page-description {
      margin: 0;
      color: #666;
      font-size: 14px;
      line-height: 1.6;
    }
  }

  .form-container {
    display: flex;
    justify-content: center;

    .form-card {
      width: 100%;
      max-width: 700px;
      padding: 32px;
      background: #fff;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgb(0 0 0 / 6%);

      .form-title {
        margin: 0 0 24px;
        color: #1a1a1a;
        font-size: 20px;
        font-weight: 600;
        text-align: center;
      }

      .note-section {
        margin-bottom: 24px;
        padding: 16px;
        background: #fef9e7;
        border-radius: 6px;

        .note-title {
          color: $primary-color-pc;
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 12px;
        }

        .note-mark {
          width: 60px;
          height: 22px;
          background: #feebe7;
          border-radius: 9px;
          margin-bottom: 12px;
          color: $primary-color-pc;
          font-size: 14px;
          font-weight: 600;
          line-height: 22px;
          text-align: center;
        }

        .note-list {
          .note-item {
            color: $primary-color-pc;
            font-size: 13px;
            line-height: 1.5;
            margin-bottom: 8px;

            &:last-child {
              margin-bottom: 0;
            }
          }
        }
      }

      .account-selection {
        margin-bottom: 20px;

        .form-label {
          color: #333;
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 8px;

          .required {
            color: #f56c6c;
            margin-right: 4px;
          }
        }

        .account-select {
          width: 100%;

          :deep(.el-input__wrapper) {
            border-radius: 6px;
          }
        }

        .account-option {
          display: flex;
          justify-content: space-between;
          align-items: center;

          .account-login {
            font-weight: 500;
          }

          .account-amount {
            color: #999;
            font-size: 12px;
          }
        }
      }

      .available-cash {
        display: flex;
        align-items: center;
        margin-bottom: 20px;
        padding: 12px;
        background: #f8f9fa;
        border-radius: 6px;

        .label {
          color: #666;
          font-size: 14px;
          margin-right: 8px;
        }

        .amount {
          color: #333;
          font-size: 14px;
          font-weight: 600;
        }
      }

      .account-status {
        margin-bottom: 24px;

        .status-message {
          padding: 16px;
          border-radius: 6px;

          .error-message {
            display: flex;
            align-items: center;
            color: #f56c6c;
            font-size: 14px;
            margin-bottom: 12px;

            .error-icon {
              margin-right: 8px;
            }
          }

          .reason-title {
            color: #f56c6c;
            font-size: 13px;
            font-weight: 500;
            margin-bottom: 12px;
          }

          .conditions-container {
            margin-top: 12px;
          }

          &.success {
            background: #f0f9ff;

            .success-message {
              display: flex;
              align-items: center;
              color: #67c23a;
              font-size: 14px;

              .success-icon {
                margin-right: 8px;
              }
            }
          }
        }
      }

      .form-actions {
        display: flex;
        justify-content: flex-end;
        gap: 12px;

        .el-button {
          min-width: 100px;
        }
      }
    }
  }
}
</style>
