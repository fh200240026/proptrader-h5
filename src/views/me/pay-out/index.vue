<template>
  <div class="pay-out">
    <router-view v-slot="{ Component }">
      <keep-alive>
        <component :is="Component" />
      </keep-alive>
    </router-view>

    <sub-page-layout :title="TEXTS.ME.PAY_OUT.TITLE" v-if="$route.name === ROUTES.PAY_OUT">
      <div class="pay-out-content-container">
        <div class="pay-out-content">
          <!-- 说明文本 -->
          <div class="description-box" v-pseudo-class:before="'gradient-border-2'">
            <p class="description">
              {{ TEXTS.ME.PAY_OUT.DESCRIPTION }}
            </p>
          </div>

          <!-- 注意事项 -->
          <div class="note-section" v-pseudo-class:before="'gradient-border-2'">
            <div class="note-title">{{ TEXTS.ME.PAY_OUT.NOTE_TITLE }}</div>
            <div class="note-mark">{{ TEXTS.ME.PAY_OUT.NOTE }}</div>
            <div class="note-list">
              <div class="note-item">1.{{ TEXTS.ME.PAY_OUT.NOTE_1 }}</div>
              <div class="note-item">2.{{ TEXTS.ME.PAY_OUT.NOTE_2 }}</div>
              <div class="note-item">3.{{ TEXTS.ME.PAY_OUT.NOTE_3 }}</div>
              <div class="note-item">4.{{ TEXTS.ME.PAY_OUT.NOTE_4 }}</div>
            </div>
          </div>

          <!-- 交易账户选择 -->
          <div class="prop-trader-account" v-loading="loading">
            <div class="section-title">
              <span class="required">*</span>
              {{ TEXTS.ME.PAY_OUT.PROP_TRADER_ACCOUNT }}
            </div>
            <van-field
              v-model="selectedAccount.login"
              readonly
              clickable
              :placeholder="TEXTS.ME.PAY_OUT.SELECT_ACCOUNT"
              @click="showAccountPicker = true"
            >
              <template #right-icon>
                <van-icon name="arrow-down" color="#fff" size="14" />
              </template>
            </van-field>
          </div>

          <!-- 可用金额展示 -->
          <div class="available-cash" v-if="selectedAccount.login">
            <div class="label">{{ TEXTS.ME.PAY_OUT.AVAILABLE_CASH }}</div>
            <div class="amount">{{ selectedAccount.amount || '-' }}</div>
          </div>
        </div>
        <!-- 提交按钮 -->
        <van-button
          class="submit-btn"
          block
          :loading="submitLoading"
          :disabled="!selectedAccount.login"
          @click="handleSubmit"
        >
          {{ TEXTS.ME.PAY_OUT.SUBMIT }}
        </van-button>
      </div>
    </sub-page-layout>

    <!-- 账户选择器 -->
    <bottom-action-sheet
      v-model="showAccountPicker"
      :title="TEXTS.ME.PAY_OUT.SELECT_ACCOUNT"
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
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import BottomActionSheet from '@/components/common/BottomActionSheet.vue'
import { TEXTS } from '@/constants/texts'
import { WITHDRAW_TYPE } from '@/constants/enums'
import { ROUTES } from '@/constants/routes'
import { withdrawablePropAccountApi } from '@/server/api/withdrawable-prop-account'
import { withdrawApi } from '@/server/api/withdraw'

const router = useRouter()
const loading = ref(false)
const selectedAccount = ref({})
const showAccountPicker = ref(false)
const submitLoading = ref(false)
const accountList = ref([])

// 转换账户列表为选择器选项格式
const accountOptions = computed(() => {
  return accountList.value.map(account => ({
    label: account.login,
    value: account.login,
    raw: account
  }))
})

// 获取可提现账户列表
const fetchAccounts = async () => {
  loading.value = true
  try {
    const res = await withdrawablePropAccountApi()
    accountList.value = res.data || []
  } catch (error) {
    showToast(error.message || TEXTS.ME.PAY_OUT.MESSAGES.ERROR)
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
    showToast(TEXTS.ME.PAY_OUT.MESSAGES.SELECT_ACCOUNT)
    return
  }

  submitLoading.value = true
  try {
    await withdrawApi({
      type: WITHDRAW_TYPE.REWARD,
      login: selectedAccount.value.login
    })
    showToast(TEXTS.ME.PAY_OUT.MESSAGES.SUCCESS)
    // 提现成功后跳转到详情页
    router.push({ name: ROUTES.PAYOUT_DETAIL })
  } catch (error) {
    showToast(error.message || TEXTS.ME.PAY_OUT.MESSAGES.ERROR)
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
      background: url('@images/pic_bg_personal-center.png') 100% no-repeat;
      background-size: 100% 100%;
    }

    .description-box {
      position: relative;
      padding: 4px;
      border-radius: 30px;
      background: transparent;

      &::after {
        position: absolute;
        z-index: 1;
        padding: 1px;
        background: $bg-white-0;
        content: '';
        inset: 4px;
        border-radius: 24px;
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
      border-radius: $border-radius;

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
        border-radius: $border-radius;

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

    .submit-btn {
      height: 44px;
      background: $primary-color;
      color: $text-white-0;
      font-size: 16px;
      border: none;
      border-radius: 22px;
    }
  }
}
</style>
