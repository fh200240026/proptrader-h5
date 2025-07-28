<template>
  <section class="account-section">
    <motion.div
      class="title-container"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }"
    >
      <p class="section-title">Choose The Best Plan</p>
    </motion.div>

    <!-- Selectors -->
    <motion.div
      class="selectors-wrapper"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }"
    >
      <div class="type-and-feature-group">
        <div
          class="type-selector"
          v-option-group="{ value: selectedVbsType, onChange: val => (selectedVbsType = val) }"
        >
          <div
            v-if="props.challengeType !== 3"
            class="type-option"
            :class="{ active: selectedVbsType === 'basic' }"
            data-option="basic"
          >
            V Basic
          </div>
          <div class="type-option" :class="{ active: selectedVbsType === 'pro' }" data-option="pro">
            V Pro
          </div>
        </div>

        <div class="features-container">
          <div v-if="selectedVbsType === 'basic'" class="feature-toggle">
            <svg
              class="checkmark-icon"
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
            >
              <path
                d="M4.5 9.45455L7.83333 12L14.5 5"
                stroke="#516DA7"
                stroke-width="1.5"
                stroke-linecap="round"
              />
            </svg>
            Leverage 1:100
          </div>
          <template v-else>
            <div v-if="props.challengeType !== 3" class="feature-toggle">
              <svg
                class="checkmark-icon"
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
              >
                <path
                  d="M4.5 9.45455L7.83333 12L14.5 5"
                  stroke="#516DA7"
                  stroke-width="1.5"
                  stroke-linecap="round"
                />
              </svg>
              Overnight And Weekend
            </div>
            <div v-if="props.challengeType !== 3" class="feature-toggle">
              <svg
                class="checkmark-icon"
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
              >
                <path
                  d="M4.5 9.45455L7.83333 12L14.5 5"
                  stroke="#516DA7"
                  stroke-width="1.5"
                  stroke-linecap="round"
                />
              </svg>
              During news releases
            </div>
            <div class="feature-toggle">
              <svg
                class="checkmark-icon"
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
              >
                <path
                  d="M4.5 9.45455L7.83333 12L14.5 5"
                  stroke="#516DA7"
                  stroke-width="1.5"
                  stroke-linecap="round"
                />
              </svg>
              Leverage 1:30
            </div>
          </template>
        </div>
      </div>

      <div class="line-divider"></div>

      <div class="balance-selector-wrapper">
        <div class="balance-selector">
          <div
            v-for="b in balanceOptions"
            :key="b"
            class="balance-option"
            :class="{ active: selectedBalance === b }"
            @click="selectedBalance = b"
          >
            ${{ b }}
          </div>
        </div>
      </div>
      <div class="line-divider"></div>
    </motion.div>

    <!-- Quick Comparison Toggle -->
    <motion.div
      class="quick-comparison-switch"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }"
    >
      <el-switch v-model="quickComparison" size="large"></el-switch>
      <span style="margin-left: 10px">Quick Overview</span>
    </motion.div>

    <div class="table-view-container" :style="{ minHeight: tableViewHeight }">
      <transition :name="transitionName" mode="out-in">
        <!-- Loading State -->
        <div v-if="loading" key="loading" class="loading-container">
          <div class="loading-spinner"></div>
          <p class="loading-text">Loading data...</p>
        </div>

        <!-- Empty State -->
        <div v-else-if="!hasTableData" key="empty" class="empty-container">
          <p class="empty-text">No data available</p>
        </div>

        <!-- Normal Table -->
        <div
          v-else-if="!quickComparison && !isMobile"
          key="normal-pc"
          class="table-container"
          ref="normalTableRef"
        >
          <div class="ellipse"></div>
          <img
            src="@/assets/images/common/light-effect-2.png"
            alt="light-effect"
            class="light-effect"
          />
          <!-- Vertical Lines -->
          <div
            v-for="(style, index) in verticalLineStyles"
            :key="`v-line-${index}`"
            class="vertical-line"
            :style="style"
          ></div>

          <div class="table-row table-header" :style="tableGridStyle">
            <div class="table-cell">Account Size</div>
            <div v-for="(header, index) in tableHeaders" :key="index" class="table-cell">
              <p>{{ getStepTitle(index) }}</p>
              <span class="step-subtitle">{{ header.subtitle }}</span>
            </div>
          </div>
          <template v-for="(row, rowIndex) in currentTableRows" :key="rowIndex">
            <div class="table-row" :style="tableGridStyle">
              <div class="table-cell label">
                {{ row.label }}
                <el-icon class="info-icon" @click="showInfoDialog(getRowTypeInfo(row), $event)">
                  <QuestionFilled />
                </el-icon>
              </div>
              <div v-for="(cell, cellIndex) in row.values" :key="cellIndex" class="table-cell">
                <span v-if="cell.originalPrice" class="price-original"
                  >${{ cell.originalPrice }}</span
                >
                <span v-if="cell.isPrice || row.label === 'Fees'" class="price-main">{{
                  cell.value
                }}</span>
                <span v-else>{{ cell.value }}</span>
              </div>
            </div>
          </template>
        </div>

        <!-- Mobile Table -->
        <div
          v-else-if="!quickComparison && isMobile"
          key="normal-mobile"
          class="mobile-table-container"
          ref="normalTableRef"
        >
          <div
            v-for="(step, stepIndex) in mobileTableData"
            :key="stepIndex"
            class="mobile-table-step"
          >
            <div class="step-header">
              <h3 class="step-title">{{ step.title }}</h3>
              <span v-if="step.subtitle" class="step-subtitle">{{ step.subtitle }}</span>
            </div>
            <div class="step-body">
              <div
                v-for="(item, itemIndex) in step.items"
                :key="itemIndex"
                class="mobile-table-row"
              >
                <div class="mobile-table-cell label">
                  {{ item.title }}
                  <el-icon
                    class="info-icon"
                    @click="showInfoDialog(getTableRowByTitle(item.title), $event)"
                  >
                    <QuestionFilled />
                  </el-icon>
                </div>
                <div class="mobile-table-cell value">
                  <span v-if="item.originalPrice" class="price-original">
                    ${{ item.originalPrice }}
                  </span>
                  <span v-if="item.isPrice" class="price-main">
                    {{ item.value }}
                  </span>
                  <span v-else>{{ item.value }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Quick Comparison Table -->
        <div v-else key="quick" class="quick-comparison-container" ref="quickTableRef">
          <!-- 固定左侧栏 -->
          <div class="quick-table-fixed-column">
            <div class="quick-table-cell header">Account Size</div>
            <template v-for="(row, rowIndex) in quickComparisonData" :key="rowIndex">
              <div v-if="rowIndex > 0" class="quick-table-cell label">
                {{ row.title }}
                <el-icon
                  class="info-icon"
                  @click="showInfoDialog(getTableRowByTitle(row.title), $event)"
                >
                  <QuestionFilled />
                </el-icon>
              </div>
            </template>
          </div>
          <!-- 可滚动内容区域 -->
          <div
            class="quick-table"
            ref="quickTableScrollRef"
            @scroll.passive="handleQuickTableScroll"
          >
            <div class="quick-table-row quick-table-header-row">
              <div v-for="balance in balanceOptions" :key="balance" class="quick-table-cell header">
                ${{ balance }}
              </div>
            </div>
            <template v-for="(row, rowIndex) in quickComparisonData" :key="rowIndex">
              <div v-if="rowIndex > 0" class="quick-table-row">
                <div v-for="balance in balanceOptions" :key="balance" class="quick-table-cell">
                  <template v-if="rowIndex === 1">
                    <!-- Fees row with original price -->
                    <span class="price-main">{{ row[balance] }}</span>
                    <span v-if="row[`${balance}_originalPrice`]" class="price-original">
                      ${{ row[`${balance}_originalPrice`] }}
                    </span>
                  </template>
                  <template v-else-if="rowIndex === 7">
                    <!-- Refundable Fee row with price styling -->
                    <span class="price-main">{{ row[balance] }}</span>
                  </template>
                  <template v-else>
                    {{ row[balance] }}
                  </template>
                </div>
              </div>
            </template>
          </div>
          <!-- Scroll Buttons -->
          <button v-if="showLeftScroll" class="scroll-button left" @click="scrollQuickTable(-200)">
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15 18L9 12L15 6"
                stroke="white"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
          <button v-if="showRightScroll" class="scroll-button right" @click="scrollQuickTable(200)">
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9 18L15 12L9 6"
                stroke="white"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </div>
      </transition>
    </div>

    <!-- Purchase Section -->
    <motion.div
      class="purchase-wrapper"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.4, delay: 0.2 } }"
      style="pointer-events: auto"
    >
      <div class="price-display">{{ currentPrice }} For {{ selectedBalance }} Account</div>
      <ActionButton
        text="Buy Challenge"
        minWidth="3.2rem"
        minHeight="0.56rem"
        :ellipseStyle="1"
        :query="challengeQuery"
      />
      <div class="price-comparison-container">
        <div class="price-comparison-header" @click="togglePriceComparison">
          <span>Price Comparison</span>
          <svg
            class="arrow-down"
            :class="{ expanded: priceComparisonExpanded }"
            width="10"
            height="6"
            viewBox="0 0 12 8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1 1.5L6 6.5L11 1.5"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        <div v-show="priceComparisonExpanded" class="price-comparison-content">
          <div class="price-comparison-list">
            <div class="price-comparison-item">
              <span class="company-name">F**O</span>
              <span class="company-price">$ 13.00</span>
            </div>
            <div class="price-comparison-item">
              <span class="company-name">Funding***T</span>
              <span class="company-price">$ 15.00</span>
            </div>
            <div class="price-comparison-item">
              <span class="company-name">Funding***T</span>
              <span class="company-price">$ 15.00</span>
            </div>
            <div class="price-comparison-item">
              <span class="company-name">Funding***T</span>
              <span class="company-price">$ 15.00</span>
            </div>
          </div>
        </div>
      </div>
      <p class="terms-links-wrapper">
        Please Check
        <a class="terms-link" href="#" @click.prevent="handleGoTerms">Terms Of Use</a> For Detailed
        Info
      </p>
    </motion.div>

    <!-- 信息弹窗 -->
    <info-popover
      v-model:visible="dialogVisible"
      :title="currentDialog?.title"
      :content="currentDialog?.message"
      :type="dialogConfig.type"
      :video-url="dialogConfig.videoUrl"
      :trigger-el="currentTriggerEl"
      :teleported="false"
    />
  </section>
</template>

<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted, watch } from 'vue'
import { motion } from 'motion-v'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { QuestionFilled } from '@element-plus/icons-vue'
import ActionButton from '@/pc/components/common/ActionButton.vue'
import InfoPopover from '@/pc/components/common/InfoPopover.vue'
import { DIALOG_CONFIG } from '@/config/dialog-config'
import { ROUTES } from '@/constants/routes'
import { _formatNumberWithCommas } from '@/utils'

defineOptions({ name: 'PlanSection' })

const props = defineProps({
  tableHeaders: {
    type: Array,
    required: true
  },
  tableData: {
    type: Object,
    required: true
  },
  challengeType: {
    type: Number,
    required: true
  },
  loading: {
    type: Boolean,
    default: false
  },
  allData: {
    type: Object,
    default: () => ({ options: [], homeData: {} })
  }
})

const { t } = useI18n()
const router = useRouter()

const selectedVbsType = ref('basic')
const selectedBalance = ref('2K')
const quickComparison = ref(false)
const priceComparisonExpanded = ref(false)
const isMobile = ref(window.innerWidth < 768)

const normalTableRef = ref(null)
const quickTableRef = ref(null)
const quickTableScrollRef = ref(null)
const tableViewHeight = ref('auto')
const transitionName = ref('slide-left')

const showLeftScroll = ref(false)
const showRightScroll = ref(false)

// 弹窗相关状态
const dialogVisible = ref(false)
const currentDialog = ref(null)
const currentTriggerEl = ref(null)
const showInfoLoading = ref(false)

// 表格行配置
const tableRows = [
  { key: 'FEES', type: 'fees' },
  { key: 'PROFIT_TARGET', type: 'profitTarget' },
  { key: 'MAX_DAILY_LOSS', type: 'maxDailyLoss' },
  { key: 'MAX_TOTAL_LOSS', type: 'maxTotalLoss' },
  { key: 'MIN_TRADING_DAYS', type: 'minTradingDays' },
  { key: 'TOTAL_PERIOD', type: 'tradingPeriod' },
  { key: 'REFUNDABLE_FEE', type: 'refundableFee' }
]

// 账户金额选项
const balanceOptions = computed(() => {
  return Object.keys(props.tableData || {}).map(balance => {
    const num = parseInt(balance)
    return num >= 1000 ? `${num / 1000}K` : balance
  })
})

// 当前选中账户金额的数值
const currentBalanceValue = computed(() => {
  const hasK = String(selectedBalance.value).includes('K')
  const num = parseInt(String(selectedBalance.value).replace('K', ''))
  return hasK ? num * 1000 : num
})

// 当前账户金额对应的表格行数据
const currentTableRows = computed(() => {
  const balanceKey = currentBalanceValue.value.toString()
  return props.tableData[balanceKey] || []
})

// 当前价格
const currentPrice = computed(() => {
  if (currentTableRows.value.length > 0 && currentTableRows.value[0].values.length > 0) {
    return currentTableRows.value[0].values[0].value
  }
  return '$9.99'
})

// 检查是否有表格数据
const hasTableData = computed(() => {
  return Object.keys(props.tableData).length > 0 && balanceOptions.value.length > 0
})

// 挑战查询参数
const challengeQuery = computed(() => ({
  challengeType: props.challengeType,
  accountType: selectedVbsType.value,
  balance: selectedBalance.value
}))

// 获取当前选项
const getCurrentOption = computed(() => {
  if (!selectedBalance.value || !props.allData?.options?.length) return null
  return props.allData.options.find(
    option => formatBalanceToDisplay(option.value) === selectedBalance.value
  )
})

// 格式化显示函数
const formatBalanceToDisplay = balance => {
  const num = parseInt(String(balance).toString().replace(/\D/g, ''))
  return num >= 1000 ? `${num / 1000}K` : num.toString()
}

// 弹窗配置
const dialogConfig = computed(() => {
  if (!currentDialog.value?.type) return DIALOG_CONFIG.default
  return DIALOG_CONFIG[currentDialog.value.type] || DIALOG_CONFIG.default
})

// 切换价格对比展开状态
const togglePriceComparison = async () => {
  priceComparisonExpanded.value = !priceComparisonExpanded.value
}

const handleGoTerms = () => {
  router.push({ name: ROUTES.PC.TERMS })
}

// 显示信息弹窗的方法
const showInfoDialog = async (row, stepIndexOrEvent = null) => {
  if (showInfoLoading.value) return
  try {
    showInfoLoading.value = true

    // 获取挑战类型的字符串表示
    const challengeTypeMap = {
      0: 'two-phase',
      1: 'one-phase',
      3: 'instant',
      4: 'climber'
    }
    const selectedPhase = challengeTypeMap[props.challengeType] || 'two-phase'

    // 检查是否是 Climber 的特殊弹窗类型
    const isClimberMaxDailyLoss = selectedPhase === 'climber' && row.type === 'maxDailyLoss'
    const isClimberMaxTotalLoss = selectedPhase === 'climber' && row.type === 'maxTotalLoss'
    const isClimberMinTradingDays = selectedPhase === 'climber' && row.type === 'minTradingDays'

    if (isClimberMaxDailyLoss) {
      // 处理 Climber 的 Max Daily Loss（所有步骤）
      const currentOption = getCurrentOption.value
      if (currentOption) {
        // 步骤到数据字段的映射
        const maxDailyLossFieldMap = {
          0: 'stepOneMaxDailyLoss', // 第1步
          1: 'stepTwoMaxDailyLoss', // 第2步
          2: 'stepThreeMaxDailyLoss' // 第3步
        }

        const balance = currentBalanceValue.value
        const fieldName = maxDailyLossFieldMap[stepIndexOrEvent]
        const maxDailyLoss = Math.abs(currentOption[fieldName] || 0)
        const dailyLossRate = ((maxDailyLoss / balance) * 100).toFixed(0)

        // 计算示例数值
        const lossExample1 = _formatNumberWithCommas(maxDailyLoss * 0.8)
        const lossExample2 = _formatNumberWithCommas(maxDailyLoss * 0.2)
        const profitExample1 = _formatNumberWithCommas(maxDailyLoss * 0.2)
        const lossAffordable = _formatNumberWithCommas(maxDailyLoss * 1.2)
        const lossExample3 = _formatNumberWithCommas(maxDailyLoss * 0.4)
        const floatingLoss = _formatNumberWithCommas(maxDailyLoss * 1.6)
        const totalLoss = _formatNumberWithCommas(maxDailyLoss * 1.2)
        const dayProfit = _formatNumberWithCommas(maxDailyLoss * 0.8)
        const openLoss = _formatNumberWithCommas(maxDailyLoss * 1.4)
        const currentLoss = _formatNumberWithCommas(maxDailyLoss * 0.6)
        const midnightLoss = _formatNumberWithCommas(maxDailyLoss * 1.2)

        const dialogContent = {
          title: t(`TRADING_CONDITIONS_INFO.${row.type}.title`),
          message: t(`TRADING_CONDITIONS_INFO.${row.type}.message_climber`, {
            dailyLossRate,
            balance: _formatNumberWithCommas(balance),
            maxDailyLoss: _formatNumberWithCommas(maxDailyLoss),
            lossExample1,
            lossExample2,
            profitExample1,
            lossAffordable,
            lossExample3,
            floatingLoss,
            totalLoss,
            dayProfit,
            openLoss,
            currentLoss,
            midnightLoss
          })
        }
        currentDialog.value = { ...dialogContent, type: row.type }
      }
    } else if (isClimberMaxTotalLoss) {
      // 处理 Climber 的 Max Total Loss（所有步骤）
      const currentOption = getCurrentOption.value
      if (currentOption) {
        // 步骤到数据字段的映射
        const maxLossFieldMap = {
          0: 'stepOneMaxLoss', // 第1步
          1: 'stepTwoMaxLoss', // 第2步
          2: 'stepThreeMaxLoss' // 第3步
        }

        const balance = currentBalanceValue.value
        const fieldName = maxLossFieldMap[stepIndexOrEvent]
        const maxTotalLoss = Math.abs(currentOption[fieldName] || 0)

        // 计算动态数值
        const maxLossRate = ((maxTotalLoss / balance) * 100).toFixed(0)
        const remainPercent = (((balance - maxTotalLoss) / balance) * 100).toFixed(0)
        const remainAmount = _formatNumberWithCommas(balance - maxTotalLoss)

        const dialogContent = {
          title: t(`TRADING_CONDITIONS_INFO.${row.type}.title`),
          message: t(`TRADING_CONDITIONS_INFO.${row.type}.message_climber`, {
            remainPercent,
            balance: _formatNumberWithCommas(balance),
            remainAmount,
            maxLossRate
          })
        }
        currentDialog.value = { ...dialogContent, type: row.type }
      }
    } else if (isClimberMinTradingDays) {
      // 处理 Climber 的 Min Trading Days（第1步和第2步）
      const currentOption = getCurrentOption.value
      if (currentOption) {
        // 步骤到数据字段的映射（第3步不需要最小交易日要求）
        const tradingDaysFieldMap = {
          0: 'stepOneTradeDays', // 第1步
          1: 'stepTwoTradeDays' // 第2步
        }
        const fieldName = tradingDaysFieldMap[stepIndexOrEvent]
        const tradingDays = currentOption[fieldName] || 0

        const dialogContent = {
          title: t(`TRADING_CONDITIONS_INFO.${row.type}.title`),
          message: t(`TRADING_CONDITIONS_INFO.${row.type}.message_climber`, {
            tradingDays
          })
        }
        currentDialog.value = { ...dialogContent, type: row.type }
      }
    } else if (row.type === 'refundableFee') {
      // 处理 Refundable Fee 的弹窗
      const dialogContent = {
        title: 'Refundable Fee',
        message:
          'The fee refunded to you along with your first reward when you become a V Prop Trader.'
      }
      currentDialog.value = { ...dialogContent, type: row.type }
    } else {
      // 使用原有逻辑
      const isTwo = selectedPhase === 'two-phase' ? '_two' : ''
      const isInstant = selectedPhase === 'instant' ? '_instant' : ''
      const isClimber = selectedPhase === 'climber' ? '_climber' : ''
      const dialogContent = {
        title: t(`TRADING_CONDITIONS_INFO.${row.type}.title`),
        message: t(`TRADING_CONDITIONS_INFO.${row.type}.message${isTwo}${isInstant}${isClimber}`)
      }
      currentDialog.value = { ...dialogContent, type: row.type }
    }

    // 设置触发元素为当前点击的元素
    if (stepIndexOrEvent && stepIndexOrEvent.target) {
      currentTriggerEl.value = stepIndexOrEvent.target
    }

    // 如果当前已经有弹窗显示，先关闭再打开，以确保位置正确计算
    if (dialogVisible.value) {
      dialogVisible.value = false
      // 使用setTimeout确保DOM已更新后再显示新弹窗
      setTimeout(() => {
        dialogVisible.value = true
      }, 50)
    } else {
      // 直接显示弹窗
      nextTick(() => {
        dialogVisible.value = true
      })
    }
  } finally {
    showInfoLoading.value = false
  }
}

// 根据标题获取对应的表格行配置
const getTableRowByTitle = title => {
  const titleToKeyMap = {
    Fees: 'FEES',
    'Refundable Fee': 'REFUNDABLE_FEE', // 保留用于快速比较表格
    'Profit Target': 'PROFIT_TARGET',
    'Max Daily Loss': 'MAX_DAILY_LOSS',
    'Max Total Loss': 'MAX_TOTAL_LOSS',
    'Minimum Trading Days': 'MIN_TRADING_DAYS',
    'Total Period': 'TOTAL_PERIOD'
  }

  const key = titleToKeyMap[title]
  return tableRows.find(row => row.key === key) || { key: '', type: 'default' }
}

// 根据行数据获取类型信息
const getRowTypeInfo = row => {
  const titleToKeyMap = {
    Fees: 'FEES',
    'Profit Target': 'PROFIT_TARGET',
    'Max Daily Loss': 'MAX_DAILY_LOSS',
    'Max Total Loss': 'MAX_TOTAL_LOSS',
    'Minimum Trading Days': 'MIN_TRADING_DAYS',
    'Total Period': 'TOTAL_PERIOD'
  }

  const key = titleToKeyMap[row.label]
  const tableRow = tableRows.find(r => r.key === key)
  return {
    label: row.label,
    type: tableRow?.type || 'default'
  }
}

// 获取步骤标题
const getStepTitle = index => {
  // 如果是最后一步（Funded Account步骤），不显示Step标题
  if (index === props.tableHeaders.length - 1) {
    return ''
  }
  return `Step ${index + 1}`
}

const tableGridStyle = computed(() => {
  const numCols = props.tableHeaders.length
  if (!numCols) return { gridTemplateColumns: '2fr' }
  return {
    gridTemplateColumns: `2fr repeat(${numCols}, 1fr)`
  }
})

const verticalLineStyles = computed(() => {
  const numCols = props.tableHeaders.length
  if (numCols === 0) return []

  const lines = []
  const totalFr = 2 + numCols

  // Line after 'Account Size' column
  lines.push({
    left: `${(2 / totalFr) * 100}%`
  })

  // Lines between step columns
  for (let i = 1; i < numCols; i++) {
    const frBefore = 2 + i
    lines.push({
      left: `${(frBefore / totalFr) * 100}%`
    })
  }

  return lines
})

// 快速比较表格数据
const quickComparisonData = computed(() => {
  // 基础行结构（包含 Refundable Fee）
  const rows = [
    { title: 'Account Size' },
    { title: 'Fees' },
    { title: 'Profit Target' },
    { title: 'Max Daily Loss' },
    { title: 'Max Total Loss' },
    { title: 'Minimum Trading Days' },
    { title: 'Total Period' },
    { title: 'Refundable Fee' }
  ]

  // 为每个账户金额添加数据
  balanceOptions.value.forEach(balanceDisplay => {
    const hasK = String(balanceDisplay).includes('K')
    const num = parseInt(String(balanceDisplay).replace('K', ''))
    const balanceValue = hasK ? num * 1000 : num
    const balanceKey = balanceValue.toString()

    const balanceTableData = props.tableData[balanceKey] || []

    // Account Size
    rows[0][balanceDisplay] = `$${balanceDisplay}`

    // 逐个设置每一行的数据，确保所有行都有值
    const feesRow = balanceTableData.find(row => row.label === 'Fees')
    const profitTargetRow = balanceTableData.find(row => row.label === 'Profit Target')
    const maxDailyLossRow = balanceTableData.find(row => row.label === 'Max Daily Loss')
    const maxTotalLossRow = balanceTableData.find(row => row.label === 'Max Total Loss')
    const minTradingDaysRow = balanceTableData.find(row => row.label === 'Minimum Trading Days')
    const totalPeriodRow = balanceTableData.find(row => row.label === 'Total Period')

    // Fees
    if (feesRow && feesRow.values && feesRow.values.length > 0) {
      rows[1][balanceDisplay] = feesRow.values[0].value || '-'
      if (feesRow.values[0].originalPrice) {
        rows[1][`${balanceDisplay}_originalPrice`] = feesRow.values[0].originalPrice
      }
    } else {
      rows[1][balanceDisplay] = '-'
    }

    // Profit Target
    rows[2][balanceDisplay] = profitTargetRow?.values?.[0]?.value || '-'

    // Max Daily Loss
    rows[3][balanceDisplay] = maxDailyLossRow?.values?.[0]?.value || '-'

    // Max Total Loss
    rows[4][balanceDisplay] = maxTotalLossRow?.values?.[0]?.value || '-'

    // Minimum Trading Days
    rows[5][balanceDisplay] = minTradingDaysRow?.values?.[0]?.value || '-'

    // Total Period
    rows[6][balanceDisplay] = totalPeriodRow?.values?.[0]?.value || '-'

    // Refundable Fee - 与 Fees 相同
    rows[7][balanceDisplay] = feesRow?.values?.[0]?.value || '-'
  })

  return rows
})

// 移动端表格数据
const mobileTableData = computed(() => {
  const balanceKey = currentBalanceValue.value.toString()
  const balanceTableData = props.tableData[balanceKey] || []

  // 按步骤组织数据
  return props.tableHeaders.map((header, stepIndex) => ({
    title: getStepTitle(stepIndex) || header.title,
    subtitle: header.subtitle,
    items: balanceTableData.map(row => ({
      title: row.label,
      value: row.values[stepIndex]?.value || '-',
      originalPrice: row.values[stepIndex]?.originalPrice,
      isPrice: row.values[stepIndex]?.isPrice || row.label === 'Fees',
      type: getRowTypeInfo(row).type
    }))
  }))
})

// 快速表格滚动相关
const scrollQuickTable = amount => {
  if (quickTableScrollRef.value) {
    quickTableScrollRef.value.scrollBy({ left: amount, behavior: 'smooth' })
  }
}

const handleQuickTableScroll = () => {
  if (!quickComparison.value) return

  const el = quickTableScrollRef.value
  if (!el) return

  const tolerance = 2
  const hasHorizontalScroll = el.scrollWidth > el.clientWidth + tolerance

  if (!hasHorizontalScroll) {
    showLeftScroll.value = false
    showRightScroll.value = false
    return
  }

  showLeftScroll.value = el.scrollLeft > tolerance
  const isAtEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - tolerance
  showRightScroll.value = !isAtEnd
}

const updateScrollButtonsVisibility = () => {
  if (!quickComparison.value) {
    showLeftScroll.value = false
    showRightScroll.value = false
    return
  }

  const checkAndUpdate = () => {
    if (quickTableScrollRef.value) {
      handleQuickTableScroll()
    } else if (quickComparison.value) {
      setTimeout(checkAndUpdate, 100)
    }
  }

  nextTick(() => {
    checkAndUpdate()
  })
}

const updateTableViewHeight = () => {
  nextTick(() => {
    const tableEl = quickComparison.value ? quickTableRef.value : normalTableRef.value
    if (tableEl) {
      const currentFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize)
      const heightInRem = tableEl.offsetHeight / currentFontSize
      tableViewHeight.value = `${heightInRem}rem`
    }

    if (quickComparison.value) {
      updateScrollButtonsVisibility()
    }
  })
}

const handleResize = () => {
  isMobile.value = window.innerWidth < 768
  updateTableViewHeight()

  if (quickComparison.value) {
    updateScrollButtonsVisibility()
  }
}

watch(quickComparison, isQuick => {
  transitionName.value = isQuick ? 'slide-left' : 'slide-right'
  if (isQuick) {
    updateScrollButtonsVisibility()
  } else {
    showLeftScroll.value = false
    showRightScroll.value = false
  }
  updateTableViewHeight()
})

watch(
  balanceOptions,
  newOptions => {
    if (newOptions.length > 0 && !newOptions.includes(selectedBalance.value)) {
      selectedBalance.value = newOptions[0]
    }
  },
  { immediate: true }
)

// 监听挑战类型变化，Instant 类型强制使用 pro
watch(
  () => props.challengeType,
  newType => {
    if (newType === 3) {
      // Instant Funding 只有 pro 选项
      selectedVbsType.value = 'pro'
    }
  },
  { immediate: true }
)

onMounted(() => {
  updateTableViewHeight()
  window.addEventListener('resize', handleResize)
  window.addEventListener('resize', updateScrollButtonsVisibility)

  if (quickComparison.value) {
    updateScrollButtonsVisibility()
  }
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  window.removeEventListener('resize', updateScrollButtonsVisibility)
})
</script>

<style lang="scss" scoped>
// 颜色变量
$primary-blue: #3b82f6;
$primary-blue-dark: #1d4ed8;
$primary-blue-darker: #1e40af;
$primary-blue-light: #60a5fa;
$blue-300: #93c5fd;
$slate-900: #0f172a;
$slate-800: #1e293b;
$white: #fff;
$gray-light: #e2e8f0;

.account-section {
  position: relative;
  margin: 1rem auto;
  color: #fff;
  text-align: center;
  max-width: 11.6rem;
}

.title-container {
  margin-bottom: 0.8rem;

  .section-title {
  }
}

.selectors-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
  margin-bottom: 0.2rem;
}

.line-divider {
  width: 100%;
  height: 1px;
  margin: 0 auto;
  background: linear-gradient(
    90deg,
    rgb(40 48 100 / 0%) 0%,
    #5062ca 22.05%,
    #5062ca 81.69%,
    rgb(40 48 100 / 0%) 100%
  );
  max-width: 6rem;
  will-change: transform;
  backface-visibility: hidden;
}

.type-and-feature-group {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
}

.type-selector {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.32rem;
  padding: 0;
  background: transparent;
}

.type-option {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 0.42rem;
  padding: 0.06rem 0;
  background: transparent;
  color: #8297c0;
  font-size: 0.16rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 0.01rem solid transparent;

  &.active {
    padding: 0.06rem 0.32rem;
    background: rgb(59 118 236 / 10%);
    color: #fff;
    font-weight: 600;
    border-radius: 13.3rem;
    border: 0.02rem solid #516da7;
  }
}

.features-container {
  display: flex;
  justify-content: center;
  gap: 0.24rem;
}

.feature-toggle {
  display: flex;
  align-items: center;
  color: #516da7;
  font-size: 0.12rem;
  font-weight: 400;
  text-align: center;
  gap: 0.08rem;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;

  .checkmark-icon {
    color: #516da7;
  }
}

.balance-selector-wrapper {
  position: relative;
  width: fit-content;
  max-width: 100%;
  margin: 0 auto;

  &::before,
  &::after {
    position: absolute;
    top: 0;
    bottom: 0;
    z-index: 2;
    width: 0.35rem;
    content: '';
    pointer-events: none;
  }

  &::before {
    left: 0;
    background: linear-gradient(to right, rgb(3 6 12 / 80%) 5%, transparent);
  }

  &::after {
    right: 0;
    background: linear-gradient(to left, rgb(3 6 12 / 80%) 5%, transparent);
  }
}

.balance-selector {
  display: flex;
  justify-content: center;
  gap: 0.32rem;
}

.balance-option {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 0.42rem;
  padding: 0.06rem 0;
  background: transparent;
  color: #8297c0;
  font-size: 0.16rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 0.01rem solid transparent;

  &.active {
    padding: 0.06rem 0.32rem;
    background: rgb(59 118 236 / 10%);
    color: #fff;
    font-weight: 600;
    border-radius: 13.3rem;
    border: 0.02rem solid #516da7;
  }
}

.quick-comparison-switch {
  display: flex;
  justify-content: center;
  align-items: center;
  color: #8297c0;
  font-size: 0.16rem;
  font-weight: 400;
  text-align: center;
  margin-bottom: 0.2rem;
  gap: 0.1rem;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;

  :deep(.el-switch) {
    --el-switch-on-color: #3b76ec;
  }
}

.table-view-container {
  position: relative;
  margin-bottom: 0.4rem;
  transition: height 0.3s ease-in-out;

  &::before {
    position: absolute;
    bottom: 0;
    left: -6.02rem;
    width: 6.02rem;
    height: 6.01rem;
    background: #4b87ff;
    content: '';
    border-radius: 6.02rem;
    filter: blur(3.32rem);
  }

  &::after {
    position: absolute;
    right: -6.02rem;
    bottom: 2.5rem;
    width: 6.02rem;
    height: 6.01rem;
    background: #4b87ff;
    content: '';
    border-radius: 6.02rem;
    filter: blur(3.32rem);
  }
}

.table-container {
  position: relative;
  margin: 0 auto;
  max-width: 11.6rem;
  overflow: hidden;
  border-radius: 0.2rem;
  border: 0.01rem solid rgb(255 255 255 / 0%);
  background: linear-gradient(
    180deg,
    rgb(147 157 255 / 8%) 0%,
    rgb(204 228 255 / 2%) 59.38%,
    rgb(147 157 255 / 8%) 100%
  );

  &::before {
    content: '';
    position: absolute;
    top: 0;
    right: 1rem;
    width: 2.92rem;
    rotate: 180deg;
    height: 0.02rem;
    background: linear-gradient(
      90deg,
      rgb(40 48 100 / 0%) 0%,
      #eaedff 10.58%,
      rgb(255 246 164 / 30%) 23.08%,
      rgb(47 92 255 / 58%) 40.87%,
      rgb(40 48 100 / 0%) 100%
    );
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0.1rem;
    width: 2.92rem;
    height: 0.02rem;
    background: linear-gradient(
      90deg,
      rgb(40 48 100 / 0%) 0%,
      #eaedff 10.58%,
      rgb(255 246 164 / 30%) 23.08%,
      rgb(47 92 255 / 58%) 40.87%,
      rgb(40 48 100 / 0%) 100%
    );
    box-shadow: 0 0 12.8px 0 rgb(115 99 255 / 50%);
  }

  .ellipse {
    position: absolute;
    bottom: -0.24rem;
    left: -0.4167rem;
    width: 1.29rem;
    height: 1.29rem;
    background: #6daaff;
    filter: blur(0.74rem);
  }

  .light-effect {
    position: absolute;
    bottom: 0;
    left: 0.1rem;
    width: 1.18rem;
    height: 0.85rem;
    opacity: 0.8;
    background: url('@/assets/images/common/light-effect-2.png') center/cover no-repeat;
  }
}

.mobile-table-container {
  width: 100%;

  .mobile-table-step {
    margin-bottom: 0.2rem;
    border: 1px solid rgb(255 255 255 / 10%);
    border-radius: 0.1rem;
    overflow: hidden;

    .step-header {
      padding: 0.16rem;
      background-color: rgb(255 255 255 / 8%);

      .step-title {
        margin: 0 0 0.04rem;
        color: #fff;
        font-size: 0.2rem;
        font-weight: 600;
      }

      .step-subtitle {
        color: #8297c0;
        font-size: 0.14rem;
      }
    }

    .step-body {
      padding: 0.08rem 0.16rem;
    }
  }

  .mobile-table-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.12rem 0;
    border-bottom: 1px solid rgb(255 255 255 / 5%);

    &:last-child {
      border-bottom: none;
    }

    .mobile-table-cell {
      &.label {
        display: flex;
        align-items: center;
        color: #fff;
        font-size: 0.16rem;
        font-weight: 500;
        gap: 0.06rem;

        .info-icon {
          color: #8297c0;
          font-size: 0.16rem;
          cursor: pointer;
          transition: color 0.3s ease;

          &:hover {
            color: #fff;
          }
        }
      }

      &.value {
        color: #fff;
        font-size: 0.16rem;
        text-align: right;

        .price-main {
          color: #3b82f6;
          font-size: 0.16rem;
          font-weight: 600;
        }

        .price-original {
          text-decoration: line-through;
          color: #8297c0;
          font-size: 0.14rem;
          margin-left: 0.08rem;
        }
      }
    }
  }
}

.quick-comparison-container {
  position: relative;
  background: linear-gradient(
    180deg,
    rgb(147 157 255 / 8%) 0%,
    rgb(204 228 255 / 2%) 59.38%,
    rgb(147 157 255 / 8%) 100%
  );
  max-width: 11.6rem;
  overflow: hidden;
  border-radius: 0.2rem;
  border: 0.01rem solid rgb(255 255 255 / 0%);

  &::before {
    content: '';
    position: absolute;
    top: 0;
    right: 1rem;
    width: 2.92rem;
    rotate: 180deg;
    height: 2px;
    background: linear-gradient(
      90deg,
      rgb(40 48 100 / 0%) 0%,
      #eaedff 10.58%,
      rgb(255 246 164 / 30%) 23.08%,
      rgb(47 92 255 / 58%) 40.87%,
      rgb(40 48 100 / 0%) 100%
    );
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0.1rem;
    width: 2.92rem;
    height: 2px;
    background: linear-gradient(
      90deg,
      rgb(40 48 100 / 0%) 0%,
      #eaedff 10.58%,
      rgb(255 246 164 / 30%) 23.08%,
      rgb(47 92 255 / 58%) 40.87%,
      rgb(40 48 100 / 0%) 100%
    );
    box-shadow: 0 0 12.8px 0 rgb(115 99 255 / 50%);
  }

  .quick-table-fixed-column {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    z-index: 10;
    display: flex;
    flex-direction: column;
    width: 2rem;
    background: linear-gradient(
      180deg,
      rgb(147 157 255 / 8%) 0%,
      rgb(204 228 255 / 2%) 59.38%,
      rgb(147 157 255 / 8%) 100%
    );
    backdrop-filter: blur(5px);

    .quick-table-cell {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: flex-start;
      width: 2rem;
      padding: 0.14rem 0.16rem;
      min-height: 0.85rem;
      min-width: 2rem;
      max-width: 2rem;

      &.header {
        flex-direction: row;
        justify-content: flex-start;
        align-items: center;
        padding: 0.4rem 0.16rem;
        color: #fff;
        font-size: 0.18rem;
        font-weight: 500;
        text-align: left;
        gap: 0.08rem;
        font-style: normal;
        line-height: normal;
        text-transform: capitalize;
      }

      &.label {
        position: relative;
        overflow: hidden;

        &::before {
          position: absolute;
          top: 0;
          right: -2rem;
          left: 0;
          z-index: 1;
          height: 0.01rem;
          content: '';
          border-top: 0.01rem solid;
          border-image-slice: 1;
          border-image-source: linear-gradient(
            to right,
            transparent 0%,
            rgb(255 255 255 / 50%) 15%,
            rgb(255 255 255 / 50%) 85%,
            transparent 100%
          );
        }

        flex-direction: row;
        justify-content: flex-start;
        align-items: center;
        color: #fff;
        font-size: 0.18rem;
        font-weight: 500;
        text-align: left;
        gap: 0.08rem;

        .info-icon {
          margin: 0;
          color: #8297c0;
          font-size: 0.18rem;
          cursor: pointer;
          transition: color 0.3s ease;
          opacity: 1;

          &:hover {
            color: #fff;
          }
        }
      }
    }
  }

  .quick-table {
    margin-left: 2rem;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;

    &::-webkit-scrollbar {
      height: 0.06rem;
    }

    &::-webkit-scrollbar-track {
      background: rgb(255 255 255 / 5%);
      border-radius: 0.03rem;
    }

    &::-webkit-scrollbar-thumb {
      background: rgb(255 255 255 / 20%);
      border-radius: 0.03rem;
    }
  }

  .quick-table-row {
    position: relative;
    display: flex;

    &:not(.quick-table-header-row) {
      &::before {
        position: absolute;
        top: 0;
        right: 0;
        left: -2rem;
        z-index: 1;
        height: 0.01rem;
        content: '';
        border-top: 0.01rem solid;
        border-image-slice: 1;
        border-image-source: linear-gradient(
          to right,
          transparent 0%,
          rgb(255 255 255 / 50%) 15%,
          rgb(255 255 255 / 50%) 85%,
          transparent 100%
        );
      }
    }
  }

  .quick-table-header-row {
    border-top: none !important;
  }

  .quick-table-cell {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    flex: 0 0 auto;
    width: 1.2rem;
    padding: 0.14rem 0.16rem;
    align-self: stretch;
    min-height: 0.85rem;
    min-width: 1.2rem;
    max-width: 1.2rem;

    &.header {
      flex-direction: row;
      justify-content: flex-start;
      align-items: center;
      color: #fff;
      font-size: 0.18rem;
      font-weight: 500;
      text-align: left;
      gap: 0.08rem;
      font-style: normal;
      line-height: normal;
      text-transform: capitalize;
    }
  }

  .quick-table-header-row .quick-table-cell {
    padding: 0.4rem 0.16rem;
    color: #fff;
    font-size: 0.18rem;
    font-weight: 600;
    text-align: left;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
  }
}

.scroll-button {
  position: absolute;
  top: 50%;
  z-index: 3;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 0.4rem;
  height: 0.4rem;
  background: rgb(255 255 255 / 10%);
  transform: translateY(-50%);
  border-radius: 50%;
  border: 1px solid rgb(255 255 255 / 20%);
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(5px);

  &:hover {
    background: rgb(59 130 246 / 50%);
  }

  svg {
    width: 0.2rem;
    height: 0.2rem;
  }

  &.left {
    left: 2.1rem;
  }

  &.right {
    right: 0.2rem;
  }
}

.table-row {
  display: grid;
  grid-template-columns: 2fr repeat(3, 1fr);
  border-top: 1px solid;
  border-image-slice: 1;
  border-image-source: linear-gradient(
    to right,
    transparent 0%,
    rgb(255 255 255 / 50%) 15%,
    rgb(255 255 255 / 50%) 85%,
    transparent 100%
  );
}

.table-header {
  border-top: none !important;
}

.table-cell {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0.14rem 0.3rem;
  align-self: stretch;
  min-height: 0.85rem;

  &.label {
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    color: #fff;
    font-size: 0.18rem;
    font-weight: 500;
    text-align: center;
    gap: 0.08rem;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;

    .info-icon {
      margin: 0;
      color: #8297c0;
      font-size: 0.18rem;
      cursor: pointer;
      transition: color 0.3s ease;
      opacity: 1;

      &:hover {
        color: #fff;
      }
    }
  }
}

.table-header .table-cell {
  padding: 0.4rem 0.3rem;
  color: #fff;

  &:first-child {
    justify-content: flex-start;
    align-items: flex-start;
    font-size: 0.32rem;
    font-weight: 600;
    text-align: left;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
  }

  p {
    font-size: 0.32rem;
    font-weight: 600;
    text-align: center;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
  }

  .step-subtitle {
    color: #8297c0;
    font-size: 0.18rem;
    font-weight: 300;
    text-align: center;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
  }
}

.price-main {
  color: #3b82f6;
  font-size: 0.18rem;
  font-weight: 600;
}

.price-original {
  text-decoration: line-through;
  color: #8297c0;
  font-size: 0.14rem;
  margin-left: 0.08rem;
}

.vertical-line {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: linear-gradient(
    to bottom,
    transparent 0%,
    rgb(255 255 255 / 50%) 15%,
    rgb(255 255 255 / 50%) 85%,
    transparent 100%
  );
  transform: translateX(-50%);
  will-change: transform;
  backface-visibility: hidden;
}

.purchase-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
  padding-bottom: 0.2rem;
  pointer-events: auto;

  .price-display {
    color: #3b82f6;
    font-size: 0.36rem;
    font-weight: 700;
  }

  .price-comparison-container {
    display: flex;
    flex-direction: column;
    width: 3.7rem;
    margin: 0 auto;
  }

  .price-comparison-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
    color: #8297c0;
    font-size: 0.14rem;

    .arrow-down {
      transition: transform 0.3s ease;

      &.expanded {
        transform: rotate(180deg);
      }
    }
  }

  .price-comparison-content {
    width: 100%;
    margin-top: 0.1rem;
    padding: 0;
    background: transparent;
    border: none;
    overflow: hidden;
  }

  .price-comparison-list {
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
  }

  .price-comparison-item {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .company-name {
      color: #fff;
      font-size: 0.14rem;
      font-weight: 400;
      text-align: center;
      font-style: normal;
      line-height: normal;
      text-transform: capitalize;
    }

    .company-price {
      color: #5a91ff;
      font-size: 0.14rem;
      font-weight: 700;
      text-align: center;
      font-style: normal;
      line-height: normal;
      text-transform: capitalize;
    }
  }

  .terms-links-wrapper {
    color: rgb(255 255 255 / 80%);
    font-size: 0.12rem;
    font-weight: 400;
    text-align: center;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;

    .terms-link {
      color: #3b76ec;
      font-size: 0.12rem;
      font-style: normal;
      font-weight: 400;
      line-height: normal;
      text-decoration-line: underline;
      text-decoration-style: solid;
      text-decoration-skip-ink: auto;
      text-decoration-thickness: auto;
      text-underline-offset: auto;
      text-underline-position: from-font;
      text-transform: capitalize;
      text-decoration: underline;
    }
  }
}

/* Slide Transitions */
.slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active {
  transition: all 0.5s ease-in-out;
}

.slide-left-leave-active,
.slide-right-leave-active {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  width: 100%;
}

/* Slide Left (Normal -> Quick) */
.slide-left-enter-from {
  transform: translateX(100%);
  opacity: 0;
}

.slide-left-leave-to {
  transform: translateX(-100%);
  opacity: 0;
}

/* Slide Right (Quick -> Normal) */
.slide-right-enter-from {
  transform: translateX(-100%);
  opacity: 0;
}

.slide-right-leave-to {
  transform: translateX(100%);
  opacity: 0;
}

/* Loading Styles */
.loading-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 4rem;
  color: #fff;
}

.empty-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 4rem;
  color: #fff;
}

.loading-spinner {
  width: 0.4rem;
  height: 0.4rem;
  border: 0.02rem solid rgb(255 255 255 / 20%);
  border-top: 0.02rem solid #3b82f6;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.loading-text,
.empty-text {
  margin-top: 0.2rem;
  color: #8297c0;
  font-size: 0.14rem;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}
</style>
