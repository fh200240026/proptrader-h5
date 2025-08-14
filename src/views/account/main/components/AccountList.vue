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
          normal: account.type === 0 || account.type === 1,
          failed: account.taskState === ACCOUNT_TASK_STATE.FAILED,
          ongoing: account.taskState === ACCOUNT_TASK_STATE.ONGOING,
          free: account.type === 2,
          payLater: account.type === 3
        }"
      >
        <!-- 账户信息 -->
        <!-- <div class="info-row">
          <div class="info-item">
            <span class="label">{{ t('ACCOUNT_LIST.LABELS.LOGIN') }}</span>
            <span class="value">{{ account.login }}</span>
            <span v-if="account.type === 2" class="free-tag">Free</span>
          </div>
          <div class="info-item">
            <span class="label account-type">{{
              account.typeStr || (account.type === 'trial' ? 'Free Trial' : '')
            }}</span>
          </div>
        </div> -->

        <div class="account-card-content">
          <div class="info-row">
            <div class="info-item">
              <span class="label">{{ t('ACCOUNT_LIST.LABELS.METHOD') }}</span>
              <span class="payment-method pay-later-method-container" v-if="account.type === 3">
                <span class="pay-later-method">{{ t('ACCOUNT_LIST.METHOD_TYPES.PAY_LATER') }}</span>
              </span>
              <span class="payment-method free-method" v-else-if="account.type === 2">{{
                t('ACCOUNT_LIST.METHOD_TYPES.FREE')
              }}</span>
              <span class="payment-method normal-method" v-else>{{
                t('ACCOUNT_LIST.METHOD_TYPES.NORMAL')
              }}</span>
            </div>
          </div>

          <div class="info-row">
            <div class="info-item">
              <span class="label">{{ t('ACCOUNT_LIST.LABELS.BALANCE') }}</span>
              <span class="value">${{ account.balance }}</span>
            </div>
            <div class="info-item">
              <span class="label">{{ t('ACCOUNT_LIST.LABELS.CHALLENGE_TYPE') }}</span>
              <span class="value">{{
                Number(account.challengeType) === 1
                  ? t('HOME.ACCOUNTSIZE.ONE_PHASE')
                  : t('HOME.ACCOUNTSIZE.TWO_PHASE')
              }}</span>
            </div>
          </div>

          <div class="info-row">
            <div class="info-item challenge-stages">
              <span class="label">{{ t('ACCOUNT_LIST.LABELS.STAGE') }}</span>
              <div class="stages-container">
                <div class="stages-row">
                  <div
                    class="stage-item"
                    :class="{ active: getStepStatus(account, 1) !== 'not-started' }"
                  >
                    <div class="status-icon" :class="getStepStatus(account, 1)">
                      <img
                        v-if="getStepStatus(account, 1) === 'success'"
                        src="@/assets/images/step-success@2x.png"
                        alt="success"
                      />
                      <img
                        v-else-if="getStepStatus(account, 1) === 'fail'"
                        src="@/assets/images/step-fail@2x.png"
                        alt="fail"
                      />
                      <img
                        v-else-if="getStepStatus(account, 1) === 'ongoing'"
                        src="@/assets/images/step-on-going@2x.png"
                        alt="ongoing"
                      />
                      <img v-else src="@/assets/images/step-not-started@2x.png" alt="not started" />
                    </div>
                    <span :class="getStepStatus(account, 1)"
                      >{{ t('ACCOUNT_LIST.STEPS.STEP_1') }}:
                      {{ getStepStatusText(account, 1) }}</span
                    >
                  </div>
                  <div
                    class="stage-item"
                    :class="{ active: getStepStatus(account, 2) !== 'not-started' }"
                  >
                    <div class="status-icon" :class="getStepStatus(account, 2)">
                      <img
                        v-if="getStepStatus(account, 2) === 'success'"
                        src="@/assets/images/step-success@2x.png"
                        alt="success"
                      />
                      <img
                        v-else-if="getStepStatus(account, 2) === 'fail'"
                        src="@/assets/images/step-fail@2x.png"
                        alt="fail"
                      />
                      <img
                        v-else-if="getStepStatus(account, 2) === 'ongoing'"
                        src="@/assets/images/step-on-going@2x.png"
                        alt="ongoing"
                      />
                      <img v-else src="@/assets/images/step-not-started@2x.png" alt="not started" />
                    </div>
                    <span :class="getStepStatus(account, 2)"
                      >{{ t('ACCOUNT_LIST.STEPS.STEP_2') }}:
                      {{ getStepStatusText(account, 2) }}</span
                    >
                  </div>
                </div>
                <div class="stages-row">
                  <div
                    class="stage-item"
                    :class="{ active: getStepStatus(account, 3) !== 'not-started' }"
                    v-if="account.challengeType !== 1"
                  >
                    <div class="status-icon" :class="getStepStatus(account, 3)">
                      <img
                        v-if="getStepStatus(account, 3) === 'success'"
                        src="@/assets/images/step-success@2x.png"
                        alt="success"
                      />
                      <img
                        v-else-if="getStepStatus(account, 3) === 'fail'"
                        src="@/assets/images/step-fail@2x.png"
                        alt="fail"
                      />
                      <img
                        v-else-if="getStepStatus(account, 3) === 'ongoing'"
                        src="@/assets/images/step-on-going@2x.png"
                        alt="ongoing"
                      />
                      <img v-else src="@/assets/images/step-not-started@2x.png" alt="not started" />
                    </div>
                    <span :class="getStepStatus(account, 3)"
                      >{{ t('ACCOUNT_LIST.STEPS.STEP_3') }}:
                      {{ getStepStatusText(account, 3) }}</span
                    >
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 操作按钮 -->
        <div class="button-group">
          <van-button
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
    <login-credentials-dialog
      v-model="showCredentialsDialog"
      :login="currentAccount?.login"
      :account="currentAccount"
    />

    <!-- 免费账户问答弹窗 -->
    <free-account-quiz-dialog
      v-model="showFreeAccountQuizDialog"
      :login="currentAccount?.login"
      @quiz-passed="handleQuizPassed"
    />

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
import FreeAccountQuizDialog from '@/components/common/FreeAccountQuizDialog.vue'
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
const showFreeAccountQuizDialog = ref(false)
const currentAccount = ref(null)
const showActionSheet = ref(false)

// 处理按钮点击
const handleAction = async (type, account) => {
  if (actionLoading.value || !account) return
  try {
    actionLoading.value = true
    currentAccount.value = account

    switch (type) {
      case 'credentials':
        // 如果是免费账户类型，先显示问答弹窗
        if (account.type === 2) {
          showFreeAccountQuizDialog.value = true
        } else {
          // 其他账户类型直接显示凭证弹窗
          showCredentialsDialog.value = true
        }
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

// 问答通过后的处理
const handleQuizPassed = () => {
  // 关闭问答弹窗
  showFreeAccountQuizDialog.value = false
  // 显示凭证弹窗
  showCredentialsDialog.value = true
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

// 获取步骤状态
const getStepStatus = (account, stepNumber) => {
  const { taskState, step, challengeType } = account
  const isOnePhaseChallenge = Number(challengeType) === 1

  // taskState=3 未开始状态，所有步骤都显示为未开始
  if (Number(taskState) === ACCOUNT_TASK_STATE.UNCHALLENGED) {
    return 'not-started'
  }

  // taskState=0或2 失败状态
  if (
    Number(taskState) === ACCOUNT_TASK_STATE.FAILED ||
    Number(taskState) === ACCOUNT_TASK_STATE.CANCELED
  ) {
    // 一步挑战 challengeType=1
    if (isOnePhaseChallenge) {
      // step=1: 步骤1显示为Fail，步骤2为Not Started
      if (Number(step) === 1) {
        return stepNumber === 1 ? 'fail' : 'not-started'
      }
      // step=2: 步骤1显示为Success，步骤2为Fail
      else if (Number(step) === 2) {
        return stepNumber === 1 ? 'success' : 'fail'
      }
    }
    // 两步/三步挑战 challengeType=0
    else {
      // step=1: 步骤1显示为Fail，步骤2和步骤3为Not Started
      if (Number(step) === 1) {
        return stepNumber === 1 ? 'fail' : 'not-started'
      }
      // step=2: 步骤1显示为Success，步骤2为Fail，步骤3为Not Started
      else if (Number(step) === 2) {
        return stepNumber === 1 ? 'success' : stepNumber === 2 ? 'fail' : 'not-started'
      }
      // step=3: 步骤1和步骤2显示为Success，步骤3为Fail
      else if (Number(step) === 3) {
        return stepNumber < 3 ? 'success' : 'fail'
      }
    }
  }

  // taskState=1 进行中状态
  if (Number(taskState) === ACCOUNT_TASK_STATE.ONGOING) {
    // 一步挑战 challengeType=1
    if (isOnePhaseChallenge) {
      // step=1: 步骤1显示为On Going，步骤2为Not Started
      if (Number(step) === 1) {
        return stepNumber === 1 ? 'ongoing' : 'not-started'
      }
      // step=2: 步骤1显示为Success，步骤2为On Going
      else if (Number(step) === 2) {
        return stepNumber === 1 ? 'success' : 'ongoing'
      }
    }
    // 两步/三步挑战 challengeType=0
    else {
      // step=1: 步骤1显示为On Going，步骤2和步骤3为Not Started
      if (Number(step) === 1) {
        return stepNumber === 1 ? 'ongoing' : 'not-started'
      }
      // step=2: 步骤1显示为Success，步骤2为On Going，步骤3为Not Started
      else if (Number(step) === 2) {
        return stepNumber === 1 ? 'success' : stepNumber === 2 ? 'ongoing' : 'not-started'
      }
      // step=3: 步骤1和步骤2显示为Success，步骤3为On Going
      else if (Number(step) === 3) {
        return stepNumber < 3 ? 'success' : 'ongoing'
      }
    }
  }

  return 'not-started'
}

// 获取步骤状态文本
const getStepStatusText = (account, stepNumber) => {
  const status = getStepStatus(account, stepNumber)
  switch (status) {
    case 'success':
      return t('ACCOUNT_LIST.STATUS.SUCCESS')
    case 'fail':
      return t('ACCOUNT_LIST.STATUS.FAIL')
    case 'ongoing':
      return t('ACCOUNT_LIST.STATUS.ONGOING')
    case 'not-started':
    default:
      return t('ACCOUNT_LIST.STATUS.NOT_STARTED')
  }
}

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
  font-family: $font-family-sf-ui-display;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-ui-display;
  }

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

    // height: 143px;
    // min-height: 236px;
    margin: 0 auto;
    padding: 15px 20px;
    background: rgb(255 252 252 / 8%);
    border-radius: 16px;
    border: 0.5px solid rgb(255 255 255 / 40%);

    &::before {
      position: absolute;
      inset: 0;
      padding: 1px;
      content: '';
      mask-composite: xor;
      border-radius: 16px;
    }

    .account-card-content {
    }

    &.failed {
      // &::before {
      //   background: linear-gradient(153deg, rgb(246 230 229 / 100%), rgb(241 91 68 / 100%));
      //   mask:
      //     linear-gradient(#fff 0 0) content-box,
      //     linear-gradient(#fff 0 0);
      //   mask-composite: exclude;
      // }
    }

    &.ongoing,
    &.normal {
      border: none;

      .value {
        font-weight: bold !important;
      }

      &::before {
        // background: url('@/assets/images/bg@2x(1).png') 100% no-repeat;
        // background-size: 100% 100%;
        background: linear-gradient(122deg, #fdb839 6%, #f26643 81%);
      }

      .account-type {
        // background: rgb($text-white-0, 50%) !important;
        background: rgb(#a92e0f, 60%) !important;
      }

      .action-btn {
        background: $bg-white-0;

        // color: $primary-color !important;
      }

      .result {
        color: #fffc2a !important;
      }
    }

    &.free {
      border: none;

      .value {
        font-weight: bold !important;
      }

      &::before {
        background: linear-gradient(122deg, #0ff0b3 6%, #036ed9 79%);
      }

      .account-type {
        // background: rgb($text-white-0, 50%) !important;
        background: rgb(#0051a2, 60%) !important;
      }

      .action-btn {
        background: $bg-white-0;

        // color: $primary-color !important;
      }

      .result {
        color: #fffc2a !important;
      }
    }

    &.pay-later {
      border: none;

      .value {
        font-weight: bold !important;
      }

      &::before {
        background: linear-gradient(122deg, #36d1dc 6%, #5b86e5 81%);
      }

      .account-type {
        background: rgb(#1a4b8b, 60%) !important;
      }

      .action-btn {
        background: $bg-white-0;
      }
    }

    .info-row {
      position: relative;
      z-index: 1;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      margin-bottom: 8px;

      .info-item {
        &:not(.challenge-stages) {
          display: flex;
          align-items: center;
        }

        .label {
          color: #fff;
          font-size: 13px;
          font-weight: 800;
          line-height: normal;
        }

        .account-type {
          padding: 6px;
          border-radius: 4px;

          // background: rgb($text-white-0, 10%);
          background: rgb(#041d1f, 60%);
          font-size: 12px;
          font-weight: 500;
          line-height: normal;
        }

        .value {
          margin-left: 8px;
          color: #fff;
          font-size: 13px;

          // font-weight: normal;
          font-weight: bold;
          line-height: normal;

          &.failed {
            color: $error-color;
          }

          &.ongoing {
            color: #ffe600;
          }
        }

        .free-tag {
          display: inline-block;
          padding: 2px 8px;
          background: rgb(0 95 114 / 70%);
          color: #00ff73;
          font-size: 15px;
          font-weight: bold;
          text-align: center;
          margin-left: 8px;
          border-radius: 4px;
          vertical-align: middle;
          box-sizing: border-box;
          border: 0.5px solid rgb(255 255 255 / 60%);
          line-height: normal;
          text-transform: capitalize;
          letter-spacing: 0;
        }
      }
    }

    .button-group {
      position: relative;
      z-index: 1;
      display: flex;
      width: 100%;
      gap: 11px;

      .action-btn {
        flex: 1;
        height: 36px;
        color: #000;
        font-family: $font-family-semibold;
        font-size: 13px;
        font-weight: bold;
        border: none;
        border-radius: 18px;
        line-height: normal;
      }
    }

    .payment-method {
      display: inline-flex;
      align-items: center;
      padding: 4px 10px;
      background: rgb(0 0 0 / 30%);
      color: #fff;
      font-size: 13px;
      font-weight: 500;
      border-radius: 4px;
      margin-left: 8px;
      border: 0.5px solid rgb(255 255 255 / 30%);
    }

    .normal-method {
      background: linear-gradient(90deg, #fff 0%, #56f9ff 100%);
      font-size: 12px;
      font-weight: 500;
      text-align: center;
      line-height: normal;
      text-transform: capitalize;
      letter-spacing: 0;
      font-variation-settings: 'opsz' auto;
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .free-method {
      background: linear-gradient(90deg, #fff 0%, #fffc2a 100%);
      font-size: 12px;
      font-weight: 500;
      text-align: center;
      line-height: normal;
      text-transform: capitalize;
      letter-spacing: 0;
      font-variation-settings: 'opsz' auto;
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .pay-later-method-container {
      position: relative;
      display: flex;
      align-items: center;
      padding: 0;
      background: rgb(#041d1f, 60%);
      box-sizing: border-box;
      border-radius: 4px;
      overflow: hidden;

      &::before {
        position: absolute;
        inset: 0;
        padding: 1px;
        background: linear-gradient(180deg, #0fefb2 0%, #fdb839 100%);
        content: '';
        border-radius: 4px;
        mask:
          linear-gradient(#fff 0 0) content-box,
          linear-gradient(#fff 0 0);
        mask-composite: xor;
        mask-composite: exclude;
        pointer-events: none;
      }
    }

    .pay-later-method {
      display: inline-block;
      padding: 4px 10px;
      background: linear-gradient(90deg, #0ff0b3 0%, #fdb839 100%);
      font-size: 12px;
      font-weight: 500;
      line-height: normal;
      letter-spacing: 0;
      font-variation-settings: 'opsz' auto;
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .challenge-stages {
      width: 100%;

      .stages-container {
        padding: 8px 0;

        // background: rgb(0 0 0 / 20%);
        // margin-top: 8px;
        border-radius: 8px;
      }

      .stages-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        margin-bottom: 4px;

        &:last-child {
          margin-bottom: 0;
        }
      }

      .stage-item {
        display: flex;
        align-items: center;
        padding: 4px 0;

        .status-icon {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          margin-right: 8px;

          img {
            width: 100%;
            height: 100%;
            object-fit: contain;
          }

          &.success {
            background: transparent;
            border: none;
          }

          &.fail {
            background: transparent;
            border: none;
          }

          &.ongoing {
            background: transparent;
            border: none;
          }

          &.not-started {
            background: transparent;
            border: none;
          }

          .van-icon {
            color: #fff;
            font-size: 12px;
          }
        }

        span {
          color: #fff;
          font-size: 13px;
          font-weight: 500;

          // font-weight: bold;
          line-height: 18px;
          white-space: nowrap;

          // text-shadow: -0.5px 0 0 #fff;

          &.success {
            color: #56ffbe;
          }

          &.fail {
            color: #f1253d;
          }

          &.not-started {
            color: #56f9ff;
          }

          &.ongoing {
            color: #fffd56;
          }
        }

        &.active {
          span {
            font-weight: 500;
          }
        }
      }
    }
  }
}
</style>
