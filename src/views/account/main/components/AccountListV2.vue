<template>
  <div class="account-list-v2">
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
        v-for="(account, index) in filteredAccounts"
        :key="account.step + account.step1Login + index"
        class="account-card"
        :class="{
          normal: account.type === ACCOUNT_TYPE_METHOD.PROP_TRADER,
          free: account.type === ACCOUNT_TYPE_METHOD.FREE_ACCOUNT,
          'pay-later': account.type === ACCOUNT_TYPE_METHOD.PAY_LATER_ACCOUNT
        }"
      >
        <!-- 步骤TAB栏 - 现在移到每个账户卡片内部 -->
        <div class="step-tabs">
          <div
            class="tab-item"
            :class="{
              active: getActiveCardTab(account) === 1,
              success: isStepCompleted(account, 1),
              fail: isStepFailed(account, 1),
              ongoing: isStepOngoing(account, 1),
              'not-started': isStepNotStarted(account, 1)
            }"
            @click="handleCardTabChange(account, 1)"
          >
            <div class="status-icon">
              <img
                v-if="isStepCompleted(account, 1)"
                src="@/assets/images/step-success_white@2x.png"
                alt="success"
              />
              <img
                v-else-if="isStepFailed(account, 1)"
                src="@/assets/images/step-fail_white@2x.png"
                alt="fail"
              />
              <img
                v-else-if="isStepOngoing(account, 1)"
                src="@/assets/images/step-on-going_white@2x.png"
                alt="ongoing"
              />
              <img v-else src="@/assets/images/step-not-started_white@2x.png" alt="not started" />
            </div>
            <span>{{ t('ACCOUNT_LIST.TABS.STEP_1') }}</span>
          </div>
          <!-- 只在两步挑战时显示Step 2标签 -->
          <div
            v-if="account.challengeType !== 1"
            class="tab-item"
            :class="{
              active: getActiveCardTab(account) === 2,
              success: isStepCompleted(account, 2),
              fail: isStepFailed(account, 2),
              ongoing: isStepOngoing(account, 2),
              'not-started': isStepNotStarted(account, 2),
              disabled: !canNavigateToStep(account, 2)
            }"
            @click="canNavigateToStep(account, 2) && handleCardTabChange(account, 2)"
          >
            <div class="status-icon">
              <img
                v-if="isStepCompleted(account, 2)"
                src="@/assets/images/step-success_white@2x.png"
                alt="success"
              />
              <img
                v-else-if="isStepFailed(account, 2)"
                src="@/assets/images/step-fail_white@2x.png"
                alt="fail"
              />
              <img
                v-else-if="isStepOngoing(account, 2)"
                src="@/assets/images/step-on-going_white@2x.png"
                alt="ongoing"
              />
              <img v-else src="@/assets/images/step-not-started_white@2x.png" alt="not started" />
            </div>
            <span>{{ t('ACCOUNT_LIST.TABS.STEP_2') }}</span>
          </div>
          <div
            class="tab-item"
            :class="{
              active: getActiveCardTab(account) === 3,
              success: isStepCompleted(account, 3),
              fail: isStepFailed(account, 3),
              ongoing: isStepOngoing(account, 3),
              'not-started': isStepNotStarted(account, 3),
              disabled: !canNavigateToStep(account, 3)
            }"
            @click="canNavigateToStep(account, 3) && handleCardTabChange(account, 3)"
          >
            <div class="status-icon">
              <img
                v-if="isStepCompleted(account, 3)"
                src="@/assets/images/step-success_white@2x.png"
                alt="success"
              />
              <img
                v-else-if="isStepFailed(account, 3)"
                src="@/assets/images/step-fail_white@2x.png"
                alt="fail"
              />
              <img
                v-else-if="isStepOngoing(account, 3)"
                src="@/assets/images/step-on-going_white@2x.png"
                alt="ongoing"
              />
              <img v-else src="@/assets/images/step-not-started_white@2x.png" alt="not started" />
            </div>
            <span>{{ t('ACCOUNT_LIST.TABS.FINAL') }}</span>
          </div>
        </div>

        <!-- 账户信息 -->
        <div class="account-card-content">
          <div class="info-row">
            <div class="info-item">
              <span class="label">{{ t('ACCOUNT_LIST.LABELS.METHOD') }}</span>
              <span
                class="payment-method pay-later-method-container"
                v-if="account.type === ACCOUNT_TYPE_METHOD.PAY_LATER_ACCOUNT"
              >
                <span class="pay-later-method">{{ t('ACCOUNT_LIST.METHOD_TYPES.PAY_LATER') }}</span>
              </span>
              <span
                class="payment-method free-method"
                v-else-if="account.type === ACCOUNT_TYPE_METHOD.FREE_ACCOUNT"
                >{{ t('ACCOUNT_LIST.METHOD_TYPES.FREE') }}</span
              >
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

          <!-- 分隔线 -->
          <div class="divider-line"></div>

          <!-- 根据当前显示的步骤显示相应的目标信息 -->
          <div class="trading-goals">
            <!-- 简化布局，直接展示目标数值，没有进度条 -->
            <div class="trading-goals-container">
              <div class="goals-column">
                <div class="goal-box">
                  <div class="goal-header">
                    <span class="goal-title">{{ t('ACCOUNT_LIST.GOALS.PROFIT') }}</span>
                    <van-icon name="info-o" size="14" />
                  </div>
                  <div class="goal-value profit">$ {{ getActiveStepTarget(account) }}</div>
                </div>
                <div class="goal-box">
                  <div class="goal-header">
                    <span class="goal-title">{{ t('ACCOUNT_LIST.GOALS.MAX_DAILY_LOSS') }}</span>
                    <van-icon name="info-o" size="14" />
                  </div>
                  <div class="goal-value loss">$ {{ getActiveStepMaxDailyLoss(account) }}</div>
                </div>
              </div>
              <div class="goals-column">
                <div class="goal-box">
                  <div class="goal-header">
                    <span class="goal-title">{{ t('ACCOUNT_LIST.GOALS.MIN_TRADING_DAYS') }}</span>
                    <van-icon name="info-o" size="14" />
                  </div>
                  <div class="goal-value days">{{ getActiveStepMinTradeDays(account) }}</div>
                </div>
                <div class="goal-box">
                  <div class="goal-header">
                    <span class="goal-title">{{ t('ACCOUNT_LIST.GOALS.MAX_LOSS') }}</span>
                    <van-icon name="info-o" size="14" />
                  </div>
                  <div class="goal-value loss">$ {{ getActiveStepMaxLoss(account) }}</div>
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
      :login="getLoginForCredentials(currentAccount)"
    />

    <!-- 免费账户问答弹窗 -->
    <free-account-quiz-dialog
      v-model="showFreeAccountQuizDialog"
      :login="getLoginForCredentials(currentAccount)"
      @quiz-passed="handleQuizPassed"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import BottomActionSheet from '@/components/common/BottomActionSheet.vue'
import { useAccountListV2Store } from '@/stores/account-list-v2'
import { storeToRefs } from 'pinia'
import LoginCredentialsDialog from '@/components/common/LoginCredentialsDialog.vue'
import FreeAccountQuizDialog from '@/components/common/FreeAccountQuizDialog.vue'
import { ROUTES } from '@/constants/routes'
import { triggerPopup } from '@/utils/popup-event'
import { updatePopupApi } from '@/server/api/update-popup'
import { useI18n } from 'vue-i18n'
import { ACCOUNT_TASK_STATE, ACCOUNT_TYPE_METHOD } from '@/constants/enums'

const accountListV2Store = useAccountListV2Store()
const { filteredAccounts, loading: accountListLoading } = storeToRefs(accountListV2Store)
const router = useRouter()
const route = useRoute()
const { t } = useI18n()

// 筛选相关
const filterOptions = [
  { label: t('ACCOUNT_LIST.FILTER.ALL'), value: 'all' },
  { label: t('ACCOUNT_LIST.FILTER.ONGOING'), value: ACCOUNT_TASK_STATE.ONGOING },
  { label: t('ACCOUNT_LIST.FILTER.UNCHALLENGED'), value: ACCOUNT_TASK_STATE.UNCHALLENGED }
]

const filterValue = ref('all')
const showFilterSheet = ref(false)

// 计算当前选中的筛选文本
const currentFilterText = computed(() => {
  const option = filterOptions.find(option => option.value === filterValue.value)
  return option ? option.label : t('ACCOUNT_LIST.FILTER.ALL')
})

// 每个账户卡片的当前激活Tab (使用对象存储每个账户的激活Tab)
const activeCardTabs = reactive({})

// 获取账户卡片的当前激活Tab
const getActiveCardTab = account => {
  const accountKey = `${account.step1Login}_${account.step2Login}_${account.step3Login}`
  // 如果没有设置，默认显示账户当前所处步骤
  if (!activeCardTabs[accountKey]) {
    // 一步挑战的情况，如果当前步骤是2，显示为3(Final)
    if (account.challengeType === 1 && account.step === 2) {
      activeCardTabs[accountKey] = 3
    } else {
      activeCardTabs[accountKey] = account.step || 1
    }
  }
  return activeCardTabs[accountKey]
}

// 处理账户卡片TAB切换
const handleCardTabChange = (account, step) => {
  const accountKey = `${account.step1Login}_${account.step2Login}_${account.step3Login}`
  // 对于一步挑战，如果点击了第2步则直接转到第3步(Final)
  if (account.challengeType === 1 && step === 2) {
    activeCardTabs[accountKey] = 3
  } else {
    activeCardTabs[accountKey] = step
  }
}

// 处理筛选选择
const handleFilterSelect = async option => {
  filterValue.value = option.value

  // 根据选择的筛选值获取数据
  if (option.value === 'all') {
    await accountListV2Store.fetchAccountListV2()
  } else {
    await accountListV2Store.fetchAccountListV2(option.value)
  }
}

// 按钮、弹窗相关
const actionLoading = ref(false)
const showCredentialsDialog = ref(false)
const showFreeAccountQuizDialog = ref(false)
const currentAccount = ref(null)

// 处理按钮点击
const handleAction = async (type, account) => {
  if (actionLoading.value || !account) return
  try {
    actionLoading.value = true
    currentAccount.value = account

    switch (type) {
      case 'credentials':
        // 如果是免费账户类型，先显示问答弹窗
        if (account.type === ACCOUNT_TYPE_METHOD.FREE_ACCOUNT) {
          showFreeAccountQuizDialog.value = true
        } else {
          // 其他账户类型直接显示凭证弹窗
          showCredentialsDialog.value = true
        }
        break
      case 'detail':
        try {
          // 根据当前选中的步骤获取对应的登录凭证
          const activeTab = getActiveCardTab(account)
          const loginToUse = getLoginForTab(account, activeTab)

          if (loginToUse) {
            await router.push({
              name: ROUTES.ACCOUNT_DETAIL,
              params: { id: loginToUse }
            })
          } else {
            console.error('No valid login found for account detail')
          }
        } catch (error) {
          console.error('Navigation failed:', error)
        }
        break
    }
  } finally {
    actionLoading.value = false
  }
}

// 根据步骤获取登录凭证
const getLoginForTab = (account, step) => {
  if (!account) return ''

  if (step === 1) {
    return account.step1Login
  } else if (step === 2) {
    return account.step2Login
  } else if (step === 3) {
    return account.step3Login
  }

  return account.step1Login // 默认返回第一步登录
}

// 获取当前步骤的登录凭证
const getLoginForCredentials = account => {
  if (!account) return ''

  // 使用当前选中的步骤来获取登录凭证
  const activeTab = getActiveCardTab(account)
  return getLoginForTab(account, activeTab)
}

// 获取用于详情页的登录凭证
const getLoginForDetail = account => {
  if (!account) return ''

  // 使用当前选中的步骤来获取登录凭证
  const activeTab = getActiveCardTab(account)
  return getLoginForTab(account, activeTab)
}

// 问答通过后的处理
const handleQuizPassed = () => {
  // 关闭问答弹窗
  showFreeAccountQuizDialog.value = false
  // 显示凭证弹窗
  showCredentialsDialog.value = true
}

// 判断是否可以导航到指定步骤
const canNavigateToStep = (account, step) => {
  // 一步挑战没有步骤2
  if (step === 2 && account.challengeType === 1) {
    return false
  }

  if (step === 2) {
    // 需要有step2Login才可用
    return !!account.step2Login
  } else if (step === 3) {
    // 需要有step3Login才可用
    return !!account.step3Login
  }
  return true // 步骤1总是可用
}

// 判断特定账户的步骤是否已完成
const isStepCompleted = (account, stepNumber) => {
  const { taskState, step, challengeType } = account
  const isOnePhaseChallenge = challengeType === 1

  // 未挑战状态下，没有完成的步骤
  if (taskState === ACCOUNT_TASK_STATE.UNCHALLENGED) {
    return false
  }

  // 失败状态
  if (taskState === ACCOUNT_TASK_STATE.FAILED || taskState === ACCOUNT_TASK_STATE.CANCELED) {
    // 一步挑战
    if (isOnePhaseChallenge) {
      // step=2: 步骤1显示为Success，步骤2为Fail
      if (step === 2) {
        return stepNumber === 1
      }
    }
    // 两步/三步挑战
    else {
      // step=2: 步骤1为Success，步骤2为Fail
      if (step === 2) {
        return stepNumber === 1
      }
      // step=3: 步骤1和步骤2为Success，步骤3为Fail
      else if (step === 3) {
        return stepNumber < 3
      }
    }
  }

  // 进行中状态
  if (taskState === ACCOUNT_TASK_STATE.ONGOING) {
    // 一步挑战
    if (isOnePhaseChallenge) {
      // step=2: 步骤1为Success，步骤2为Ongoing
      if (step === 2) {
        return stepNumber === 1
      }
    }
    // 两步/三步挑战
    else {
      // step=2: 步骤1为Success，步骤2为Ongoing
      if (step === 2) {
        return stepNumber === 1
      }
      // step=3: 步骤1和步骤2为Success，步骤3为Ongoing
      else if (step === 3) {
        return stepNumber < 3
      }
    }
  }

  return false
}

// 判断特定账户的步骤是否进行中
const isStepOngoing = (account, stepNumber) => {
  const { taskState, step, challengeType } = account
  const isOnePhaseChallenge = challengeType === 1

  // 只有进行中状态才会有ongoing的步骤
  if (taskState !== ACCOUNT_TASK_STATE.ONGOING) {
    return false
  }

  // 一步挑战
  if (isOnePhaseChallenge) {
    // step=1: 步骤1为Ongoing，步骤2为Not Started
    if (step === 1) {
      return stepNumber === 1
    }
    // step=2: 步骤1为Success，步骤2为Ongoing
    else if (step === 2) {
      return stepNumber === 2
    }
  }
  // 两步/三步挑战
  else {
    // step=1: 步骤1为Ongoing，步骤2和步骤3为Not Started
    if (step === 1) {
      return stepNumber === 1
    }
    // step=2: 步骤1为Success，步骤2为Ongoing，步骤3为Not Started
    else if (step === 2) {
      return stepNumber === 2
    }
    // step=3: 步骤1和步骤2为Success，步骤3为Ongoing
    else if (step === 3) {
      return stepNumber === 3
    }
  }

  return false
}

// 判断特定账户的步骤是否失败
const isStepFailed = (account, stepNumber) => {
  const { taskState, step, challengeType } = account
  const isOnePhaseChallenge = challengeType === 1

  // 只有失败状态才会有失败的步骤
  if (taskState !== ACCOUNT_TASK_STATE.FAILED && taskState !== ACCOUNT_TASK_STATE.CANCELED) {
    return false
  }

  // 一步挑战
  if (isOnePhaseChallenge) {
    // step=1: 步骤1显示为Fail，步骤2为Not Started
    if (step === 1) {
      return stepNumber === 1
    }
    // step=2: 步骤1显示为Success，步骤2为Fail
    else if (step === 2) {
      return stepNumber === 2
    }
  }
  // 两步/三步挑战
  else {
    // step=1: 步骤1显示为Fail，步骤2和步骤3为Not Started
    if (step === 1) {
      return stepNumber === 1
    }
    // step=2: 步骤1显示为Success，步骤2为Fail，步骤3为Not Started
    else if (step === 2) {
      return stepNumber === 2
    }
    // step=3: 步骤1和步骤2显示为Success，步骤3为Fail
    else if (step === 3) {
      return stepNumber === 3
    }
  }

  return false
}

// 判断特定账户的步骤是否未开始
const isStepNotStarted = (account, stepNumber) => {
  return (
    !isStepCompleted(account, stepNumber) &&
    !isStepOngoing(account, stepNumber) &&
    !isStepFailed(account, stepNumber)
  )
}

// 获取当前激活步骤的目标利润
const getActiveStepTarget = account => {
  const activeStep = getActiveCardTab(account)
  if (activeStep === 1) {
    return account.step1Target
  } else if (activeStep === 2) {
    return account.step2Target
  }
  return 0 // 第三阶段没有目标利润
}

// 获取当前激活步骤的最大每日损失
const getActiveStepMaxDailyLoss = account => {
  const activeStep = getActiveCardTab(account)
  if (activeStep === 1) {
    return account.step1MaxDailyLoss
  } else if (activeStep === 2) {
    return account.step2MaxDailyLoss
  } else if (activeStep === 3) {
    return account.step3MaxDailyLoss
  }
  return 0
}

// 获取当前激活步骤的最大总损失
const getActiveStepMaxLoss = account => {
  const activeStep = getActiveCardTab(account)
  if (activeStep === 1) {
    return account.step1MaxLoss
  } else if (activeStep === 2) {
    return account.step2MaxLoss
  } else if (activeStep === 3) {
    return account.step3MaxLoss
  }
  return 0
}

// 获取当前激活步骤的最小交易天数
const getActiveStepMinTradeDays = account => {
  const activeStep = getActiveCardTab(account)
  if (activeStep === 1) {
    return account.step1MinTradeDays
  } else if (activeStep === 2) {
    return account.step2MinTradeDays
  }
  return 0 // 第三阶段没有最小交易天数
}

const noAccountListData = computed(() => {
  return !accountListLoading.value && filteredAccounts.value.length === 0
})

// 获取账户列表
onMounted(async () => {
  try {
    const data = await accountListV2Store.fetchAccountListV2()

    // 初始化每个账户的默认激活Tab
    data.forEach(account => {
      const accountKey = `${account.step1Login}_${account.step2Login}_${account.step3Login}`
      activeCardTabs[accountKey] = account.step || 1
    })

    // 检查是否有需要弹窗的账户
    const popupAccounts = data.filter(account => account.isNeedPopup > 0)
    if (popupAccounts.length > 0) {
      // 按顺序触发弹窗并更新状态
      for (const account of popupAccounts) {
        try {
          // 先触发对应的弹窗
          if (account.isNeedPopup === 1) {
            triggerPopup('ACCOUNT_DISCOUNT')
          } else if (account.isNeedPopup === 2) {
            triggerPopup('ACCOUNT_BUY_ONE_GET_ONE')
          }

          // 获取当前账户的登录信息
          const loginToUpdate = getLoginForCredentials(account)
          if (loginToUpdate) {
            // 更新弹窗状态
            await updatePopupApi({ login: loginToUpdate })
          }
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
.account-list-v2 {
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
    width: 100%;
    margin: 0 auto;
    padding: 0 0 15px; /* 移除顶部padding，使TAB紧贴上边缘 */
    background: rgb(255 252 252 / 8%);
    border-radius: 16px;
    box-sizing: border-box;
    border: 0.5px solid rgb(255 255 255 / 40%);

    &::before {
      position: absolute;
      inset: 0;
      padding: 1px;
      content: '';
      mask-composite: xor;
      border-radius: 16px;
    }

    &.normal {
      border: none;

      .value {
        font-weight: bold !important;
      }

      &::before {
        // background: linear-gradient(122deg, #fdb839 6%, #f26643 81%);
      }

      .action-btn {
        background: $bg-white-0;
      }
    }

    &.free {
      border: none;

      .value {
        font-weight: bold !important;
      }

      &::before {
        // background: linear-gradient(122deg, #0ff0b3 6%, #036ed9 79%);
      }

      .action-btn {
        background: $bg-white-0;
      }
    }

    &.pay-later {
      border: none;

      .value {
        font-weight: bold !important;
      }

      &::before {
        // background: linear-gradient(122deg, #36d1dc 6%, #5b86e5 81%);
      }

      .action-btn {
        background: $bg-white-0;
      }
    }

    .step-tabs {
      position: relative;
      z-index: 1;
      display: flex;
      align-items: center;
      width: 100%; /* 确保宽度100% */
      background: transparent;
      border-radius: 0; /* 移除圆角，使其紧贴card边缘 */
      margin-bottom: 15px;
      overflow: hidden;
      border-top-left-radius: 16px; /* 只保留顶部圆角 */
      border-top-right-radius: 16px;

      .tab-item {
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
        flex: 1; /* 默认等分空间 */
        height: 46px;
        padding: 0 5px;
        background: rgb(255 255 255 / 15%);
        color: #fff;
        font-size: 13px;
        font-weight: 500;
        cursor: pointer;
        border-right: 0.5px solid #fff;

        &:first-child {
          border-top-left-radius: 16px;
        }

        &:last-child {
          border-top-right-radius: 16px;
          border-right: none; /* 最后一个标签不需要右边框 */
        }

        /* 默认TAB样式基于其状态而非激活状态 */
        &.success {
          background: linear-gradient(180deg, #08a5ca 7%, #51b14d 100%);
        }

        &.fail {
          background: linear-gradient(180deg, #f1253d 0%, #c91f34 100%);
        }

        &.ongoing {
          background: linear-gradient(180deg, #f0c653 0%, #f39f22 100%);
        }

        &.not-started,
        &.disabled {
          background: linear-gradient(180deg, #ccc 0%, #9c9c9c 100%);
        }

        /* 激活状态只改变长度和字重，不改变底色 */
        &.active {
          z-index: 2; /* 提高激活TAB的层级 */
          flex: 1.5; /* 激活状态的TAB更长 */
          font-weight: bold;
        }

        &.disabled {
          // opacity: 0.5;
          cursor: not-allowed;
        }

        .status-icon {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 18px;
          height: 18px;
          margin-right: 5px;

          img {
            width: 100%;
            height: 100%;
            object-fit: contain;
          }
        }

        span {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }
    }

    .account-card-content {
      padding: 0 15px; /* 添加内容部分的左右padding */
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

        .value {
          margin-left: 8px;
          color: #fff;
          font-size: 13px;
          font-weight: bold;
          line-height: normal;
        }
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
      border: 1px solid rgb(255 255 255 / 30%);
    }

    .normal-method {
      position: relative;
      padding: 4px 10px;
      border-radius: 4px;
      font-variation-settings: 'opsz' auto;
      background: linear-gradient(90deg, #fdb739 0%, #f36e41 100%);
      background-clip: text;
      -webkit-text-fill-color: transparent;
      font-size: 12px;
      font-weight: 500;
      text-align: center;
      line-height: normal;
      text-transform: capitalize;
      letter-spacing: 0;
      overflow: hidden;

      &::before {
        position: absolute;
        inset: 0;
        padding: 1px;
        background: linear-gradient(180deg, #fdb839 0%, #f36d42 100%);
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

    .free-method {
      position: relative;
      padding: 4px 10px;
      border-radius: 4px;
      font-variation-settings: 'opsz' auto;
      background: linear-gradient(90deg, #0eeeb3 0%, #02a7ef 100%);
      background-clip: text;
      -webkit-text-fill-color: transparent;
      font-size: 12px;
      font-weight: 500;
      text-align: center;
      line-height: normal;
      text-transform: capitalize;
      letter-spacing: 0;
      overflow: hidden;

      &::before {
        position: absolute;
        inset: 0;
        padding: 1px;
        background: linear-gradient(180deg, #0ff0b3 0%, #02a7f0 100%);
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

    .trading-goals {
      position: relative;
      z-index: 1;
      margin: 15px 0;

      .trading-goals-container {
        display: flex;
        justify-content: space-between;

        .goals-column {
          display: flex;
          flex-direction: column;
          flex: 1;
          max-width: 50%;

          &:first-child {
            margin-right: 10px;
          }
        }

        .goal-box {
          display: flex;
          flex-direction: column;
          flex: 1;
          margin-bottom: 16px;

          .goal-header {
            display: flex;
            align-items: center;
            color: #fff;
            font-size: 13px;
            font-weight: 800;
            margin-bottom: 6px;
            white-space: nowrap;

            .goal-title {
              margin-right: 4px;
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
            }
          }

          .goal-value {
            font-size: 13px;
            font-weight: bold;

            &.profit {
              color: #0ff0b3;
            }

            &.loss {
              color: #fdb839;
            }

            &.days {
              color: #0ff0b3;
            }
          }
        }
      }
    }

    .divider-line {
      width: 100%;
      border-top: 1px dashed rgb(216 216 216 / 60%);
      margin: 15px 0;
    }

    .button-group {
      position: relative;
      z-index: 1;
      display: flex;
      justify-content: center;
      width: 100%;
      padding: 0 20px;
      gap: 11px;
      margin-top: 15px;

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
  }
}
</style>
