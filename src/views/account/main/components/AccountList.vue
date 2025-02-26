<template>
  <div class="account-list">
    <!-- 账户列表标题和筛选器 -->
    <div class="header">
      <h2 class="title">{{ t('ACCOUNT_LIST.TITLE') }}</h2>
      <div v-touch class="filter" @click="showFilterSheet = true">
        <span>{{ currentFilterText }}</span>
        <van-icon name="arrow-down" />
      </div>
    </div>

    <!-- 账户卡片列表 -->
    <div class="list-container" v-loading="accountListLoading" v-no-data="noAccountListData">
      <div
        v-for="(account, index) in accounts"
        :key="account.login"
        class="account-card"
        :class="{
          failed: account.taskState === ACCOUNT_TASK_STATE.FAILED,
          ongoing: account.taskState === ACCOUNT_TASK_STATE.ONGOING
        }"
      >
        <!-- 账户信息 -->
        <div class="info-row">
          <div class="info-item">
            <span class="label">{{ t('ACCOUNT_LIST.LABELS.LOGIN') }}</span>
            <span class="value">{{ account.login }}</span>
          </div>
          <div class="info-item">
            <span class="label account-type">{{
              account.typeStr || (account.type === 'trial' ? 'Free Trial' : '')
            }}</span>
          </div>
        </div>

        <div class="info-row">
          <div class="info-item">
            <span class="label">{{ t('ACCOUNT_LIST.LABELS.BALANCE') }}</span>
            <span class="value">${{ account.balance }}</span>
          </div>
          <div class="info-item">
            <span class="label">{{ t('ACCOUNT_LIST.LABELS.RESULT') }}</span>
            <span class="value" :class="account.taskStateStr.toLowerCase()">
              {{ account.taskStateStr }}
            </span>
          </div>
        </div>

        <!-- 操作按钮 -->
        <div class="button-group">
          <van-button
            type="primary"
            class="action-btn"
            :class="{ disabled: actionLoading }"
            @click="handleAction('credentials', account)"
            >{{ t('ACCOUNT_LIST.BUTTONS.CREDENTIALS') }}</van-button
          >
          <van-button
            class="action-btn"
            :class="{ disabled: actionLoading }"
            @click="handleAction('detail', account)"
            >{{ t('ACCOUNT_LIST.BUTTONS.DETAIL') }}</van-button
          >
        </div>
      </div>
    </div>

    <!-- 筛选动作面板 -->
    <bottom-action-sheet
      teleport="body"
      v-model="showFilterSheet"
      :options="filterOptions"
      @select="handleFilterSelect"
      :selected-value="filterValue"
    />

    <!-- 登录凭证弹窗 -->
    <login-credentials-dialog v-model="showCredentialsDialog" :login="currentAccount?.login" />

    <!-- 底部操作表 -->
    <bottom-action-sheet v-model="showActionSheet" :actions="actionList" @select="handleAction" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import BottomActionSheet from '@/components/common/BottomActionSheet.vue'
import { useAccountListStore } from '@/stores/account-list'
import { storeToRefs } from 'pinia'
import { ACCOUNT_TASK_STATE, POPUP_EVENTS } from '@/constants/enums'
import LoginCredentialsDialog from '@/components/common/LoginCredentialsDialog.vue'
import { ROUTES } from '@/constants/routes'
import { triggerPopup } from '@/utils/popup-event'
import { updatePopupApi } from '@/server/api/update-popup'
import { useI18n } from 'vue-i18n'

const accountListStore = useAccountListStore()
const { accountListData, loading: accountListLoading } = storeToRefs(accountListStore)
const router = useRouter()
const route = useRoute()
const { t } = useI18n()

// 筛选选项
const filterOptions = [
  { label: t('ACCOUNT_LIST.FILTER.ALL'), value: 'all' },
  // { label: t('ACCOUNT_LIST.FILTER.FAILED'), value: ACCOUNT_TASK_STATE.FAILED },
  { label: t('ACCOUNT_LIST.FILTER.ONGOING'), value: ACCOUNT_TASK_STATE.ONGOING },
  { label: t('ACCOUNT_LIST.FILTER.UNCHALLENGED'), value: ACCOUNT_TASK_STATE.UNCHALLENGED }
]

// 当前筛选值
const filterValue = ref('all')
const showFilterSheet = ref(false)

// 计算当前选中的筛选文本
const currentFilterText = computed(() => {
  const option = filterOptions.find(option => option.value === filterValue.value)
  return option ? option.label : t('ACCOUNT_LIST.FILTER.ALL')
})

// 处理筛选选择
const handleFilterSelect = option => {
  filterValue.value = option.value
}

// 使用 store 中的数据，添加筛选逻辑
const accounts = computed(() => {
  const list = accountListData.value.list
  if (filterValue.value === 'all') {
    return list
  }
  return list.filter(account => Number(account.taskState) === filterValue.value)
})

const actionLoading = ref(false)

// 凭证弹窗相关
const showCredentialsDialog = ref(false)
const currentAccount = ref(null)
const showActionSheet = ref(false)

// 处理按钮点击
const handleAction = async (type, account) => {
  if (actionLoading.value || !account) return
  try {
    actionLoading.value = true
    switch (type) {
      case 'credentials':
        currentAccount.value = account
        showCredentialsDialog.value = true
        break
      case 'detail':
        try {
          await router.push({
            name: ROUTES.ACCOUNT_DETAIL,
            params: { id: account.login }
          })
        } catch (error) {
          console.error('Navigation failed:', error)
          showToast(t('ERRORS.ACCOUNT.FETCH_FAILED'))
        }
        break
    }
  } finally {
    actionLoading.value = false
  }
}

const actionList = computed(() => [
  {
    type: 'credentials',
    text: t('ACCOUNT_LIST.ACTIONS.CREDENTIALS')
  },
  {
    type: 'detail',
    text: t('ACCOUNT_LIST.ACTIONS.DETAIL')
  }
])

const noAccountListData = computed(() => {
  return (
    !accountListLoading.value &&
    (!accountListData.value.list || accountListData.value.list.length === 0)
  )
})

// 获取账户列表
onMounted(async () => {
  try {
    const result = await accountListStore.fetchAccountList()
    // 检查是否有需要弹窗的账户
    const popupAccounts = result.list.filter(account => account.isNeedPopup > 0)
    if (popupAccounts.length > 0) {
      // 按顺序触发弹窗并更新状态
      for (const account of popupAccounts) {
        try {
          // 先触发对应的弹窗
          if (account.isNeedPopup === 1) {
            triggerPopup(POPUP_EVENTS.ACCOUNT_DISCOUNT)
          } else if (account.isNeedPopup === 2) {
            triggerPopup(POPUP_EVENTS.ACCOUNT_BUY_ONE_GET_ONE)
          }
          // 再更新弹窗状态
          await updatePopupApi({ login: account.login })
        } catch (error) {
          console.error('Failed to update popup status:', error)
        }
      }
    }
  } catch (error) {
    console.error('Failed to fetch account list:', error)
  }
})
</script>

<style lang="scss" scoped>
.account-list {
  padding: 25px 20px;

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;

    .title {
      margin: 0;
      color: #fff;
      font-family: $font-family-bold;
      font-size: 18px;
    }

    .filter {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 107px;
      height: 30px;
      padding: 0 12px;
      background: $bg-dark-3;
      background: rgb(255 255 255 / 15%);
      cursor: pointer;
      border-radius: 10px;
      border: 1px solid rgb(255 255 255 / 65%);

      span {
        color: #fff;
        font-size: 13px;
      }

      .van-icon {
        color: #fff;
        font-size: 12px;
        margin-left: auto;
      }
    }
  }

  .list-container {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .account-card {
    position: relative;

    // width: 335px;
    width: 100%;
    height: 143px;
    margin: 0 auto;
    padding: 15px 20px;
    background: rgb(255 252 252 / 8%);
    border-radius: 24px;

    &::before {
      position: absolute;
      inset: 0;
      padding: 1px;
      content: '';
      mask-composite: xor;
      border-radius: 24px;
    }

    &.failed {
      &::before {
        background: linear-gradient(153deg, rgb(246 230 229 / 100%), rgb(241 91 68 / 100%));
        mask:
          linear-gradient(#fff 0 0) content-box,
          linear-gradient(#fff 0 0);
        mask-composite: exclude;
      }
    }

    &.ongoing {
      &::before {
        background: url('@/assets/images/bg@2x(1).png') 100% no-repeat;
        background-size: 100% 100%;
      }

      .account-type {
        background: rgb($text-white-0, 50%) !important;
      }

      .action-btn {
        background: $bg-white-0;
        color: $primary-color !important;
      }
    }

    .info-row {
      position: relative;
      z-index: 1;
      display: flex;
      justify-content: space-between;
      margin-bottom: 15px;

      .info-item {
        .label {
          color: #fff;
          font-size: 13px;
          line-height: 15px;
        }

        .account-type {
          padding: 6px;
          border-radius: 10px;
          background: rgb($text-white-0, 10%);
          font-family: $font-family-bold;
          font-size: 12px;
          line-height: 14px;
        }

        .value {
          margin-left: 8px;
          color: #fff;
          font-family: $font-family-bold;
          font-size: 13px;
          line-height: 15px;

          &.failed {
            color: $error-color;
          }

          &.ongoing {
            color: #ffe600;
          }
        }
      }
    }

    .button-group {
      position: relative;
      z-index: 1;
      display: flex;
      gap: 11px;

      .action-btn {
        flex: 1;
        height: 36px;
        font-family: $font-family-semibold;
        font-size: 13px;
        border: none;
        border-radius: 18px;
        line-height: 16px;
      }
    }
  }
}
</style>
