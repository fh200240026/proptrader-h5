<template>
  <section class="account-section">
    <motion.div
      class="title-container"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }"
    >
      <p class="section-title">
        Select Your <img :src="logoVText" alt="V" class="logo-in-text" /> Preferred Account Size
        <br />
        <span class="challenge-text">To Begin The Challenge !</span>
      </p>
      <p class="section-subtitle">
        Once You Meet The Trading Objectives
        <br />You'll Unlock A Funded Account And Start Earning Your Share Of The Profits.
      </p>
    </motion.div>

    <!-- Selectors -->
    <motion.div
      class="selectors-wrapper"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }"
    >
      <div class="phase-selector">
        <div
          class="phase-option"
          :class="{ active: selectedPhase === 'instant' }"
          @click="handlePhaseClick('instant')"
        >
          Instant
        </div>
        <div
          class="phase-option"
          :class="{ active: selectedPhase === 'one-phase' }"
          @click="handlePhaseClick('one-phase')"
        >
          1 Step
        </div>
        <div
          class="phase-option"
          :class="{ active: selectedPhase === 'two-phase' }"
          @click="handlePhaseClick('two-phase')"
        >
          2 Step
        </div>
        <div
          class="phase-option"
          :class="{ active: selectedPhase === 'climber' }"
          @click="handlePhaseClick('climber')"
        >
          Climber
        </div>
      </div>

      <div class="type-selector">
        <div
          v-if="selectedPhase !== 'instant'"
          class="type-option"
          :class="{ active: selectedVbsType === 'basic' }"
          @click="handleVbsTypeClick('basic')"
        >
          V Basic
        </div>
        <div
          v-if="selectedPhase !== 'two-phase' || selectedBalance !== '1K'"
          class="type-option"
          :class="{ active: selectedVbsType === 'pro' }"
          @click="handleVbsTypeClick('pro')"
        >
          V Pro
        </div>
      </div>

      <div class="balance-container">
        <!-- Left Arrow -->
        <button
          v-if="showBalanceLeftScroll"
          class="balance-scroll-button left"
          @click="scrollBalance(-200)"
        >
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

        <!-- Balance Selector -->
        <div class="balance-selector-wrapper">
          <div
            class="balance-selector"
            ref="balanceSelectorRef"
            @scroll.passive="handleBalanceScroll"
          >
            <div
              v-for="b in balanceOptions"
              :key="b"
              class="balance-option-wrapper"
              :class="{ 'has-tag': shouldShowPromotionTag(b) }"
            >
              <div
                class="balance-option"
                :class="{ active: selectedBalance === b }"
                @click="handleBalanceClick(b)"
              >
                ${{ b }}
              </div>
              <PromotionTag v-if="shouldShowPromotionTag(b)" />
            </div>
          </div>
        </div>

        <!-- Right Arrow -->
        <button
          v-if="showBalanceRightScroll"
          class="balance-scroll-button right"
          @click="scrollBalance(200)"
        >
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
    </motion.div>

    <!-- Features Section with Quick Overview -->
    <motion.div
      class="features-wrapper"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.3 } }"
    >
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
              stroke="#97A3BA"
              stroke-width="1.5"
              stroke-linecap="round"
            />
          </svg>
          Leverage 1:100
        </div>
        <template v-else>
          <div v-if="selectedPhase !== 'instant'" class="feature-toggle">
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
                stroke="#97A3BA"
                stroke-width="1.5"
                stroke-linecap="round"
              />
            </svg>
            Overnight And Weekend
          </div>
          <div v-if="selectedPhase !== 'instant'" class="feature-toggle">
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
                stroke="#97A3BA"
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

      <!-- Quick Comparison Toggle -->
      <div class="quick-comparison-switch">
        <span>Quick Overview</span>
        <el-switch v-model="quickComparison" size="large"></el-switch>
      </div>
    </motion.div>

    <div class="table-view-container" :style="{ minHeight: tableViewHeight }">
      <transition :name="transitionName" mode="out-in">
        <!-- Normal Table -->
        <div
          v-if="!quickComparison && !isMobile"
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
            <div v-for="(step, index) in currentConditionData" :key="index" class="table-cell">
              <p>{{ getStepTitle(index) }}</p>
              <span class="step-subtitle">{{ getStepSubtitle(index) }}</span>
            </div>
          </div>
          <div class="table-row" :style="tableGridStyle">
            <div class="table-cell label">
              Fees
              <el-icon class="info-icon" @click="showInfoDialog(tableRows[0], $event)">
                <QuestionFilled />
              </el-icon>
            </div>
            <div v-for="(fee, index) in feesData" :key="index" class="table-cell">
              <span class="price-main">{{ fee.value }}</span>
              <span v-if="fee.originalPrice" class="price-original">{{ fee.originalPrice }}</span>
            </div>
          </div>
          <div class="table-row" :style="tableGridStyle">
            <div class="table-cell label">
              Profit Target
              <el-icon class="info-icon" @click="showInfoDialog(tableRows[1], $event)">
                <QuestionFilled />
              </el-icon>
            </div>
            <div v-for="(value, index) in profitTarget" :key="index" class="table-cell">
              {{ value }}
            </div>
          </div>
          <div class="table-row" :style="tableGridStyle">
            <div class="table-cell label">
              Max Daily Loss
              <el-icon class="info-icon" @click="showInfoDialog(tableRows[2], $event)">
                <QuestionFilled />
              </el-icon>
            </div>
            <div v-for="(value, index) in maxDailyLoss" :key="index" class="table-cell">
              {{ value }}
            </div>
          </div>
          <div class="table-row" :style="tableGridStyle">
            <div class="table-cell label">
              Max Total Loss
              <el-icon class="info-icon" @click="showInfoDialog(tableRows[3], $event)">
                <QuestionFilled />
              </el-icon>
            </div>
            <div v-for="(value, index) in maxTotalLoss" :key="index" class="table-cell">
              {{ value }}
            </div>
          </div>
          <div class="table-row" :style="tableGridStyle">
            <div class="table-cell label">
              Minimum Trading Days
              <el-icon class="info-icon" @click="showInfoDialog(tableRows[4], $event)">
                <QuestionFilled />
              </el-icon>
            </div>
            <div v-for="(value, index) in minTradingDays" :key="index" class="table-cell">
              {{ value }}
            </div>
          </div>
          <div v-if="selectedPhase === 'instant'" class="table-row" :style="tableGridStyle">
            <div class="table-cell label">Floating loss</div>
            <div v-for="(value, index) in floatingLoss" :key="index" class="table-cell">
              {{ value }}
            </div>
          </div>
          <div
            v-if="selectedPhase !== 'two-phase' || selectedBalance !== '1K'"
            class="table-row"
            :style="tableGridStyle"
          >
            <div class="table-cell label">
              Total Period
              <el-icon class="info-icon" @click="showInfoDialog(tableRows[5], $event)">
                <QuestionFilled />
              </el-icon>
            </div>
            <div v-for="(value, index) in tradingPeriod" :key="index" class="table-cell">
              {{ value }}
            </div>
          </div>
        </div>

        <!-- Mobile Table -->
        <MobileAccountTable
          v-else-if="!quickComparison && isMobile"
          key="normal-mobile"
          :table-data="mobileTableDataWithSubtitle"
          :loading="accountSizeLoading"
          :selected-phase="selectedPhase"
          @show-info="showInfoDialog"
          ref="normalTableRef"
        />

        <!-- Quick Comparison Table -->
        <div
          v-else
          key="quick"
          v-loading="{ show: accountSizeLoading }"
          class="quick-comparison-container"
          ref="quickTableRef"
        >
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
                    <!-- Step 1 Fees or Fees row with original price -->
                    <span class="price-main">{{ row[balance] }}</span>
                    <span
                      v-if="selectedPhase !== 'climber' && row[`${balance}_originalPrice`]"
                      class="price-original"
                    >
                      ${{ row[`${balance}_originalPrice`] }}
                    </span>
                  </template>
                  <template v-else-if="selectedPhase === 'climber' && rowIndex === 2">
                    <!-- Step 2 Fees row with price styling (Climber only) -->
                    <span class="price-main">{{ row[balance] }}</span>
                  </template>
                  <template
                    v-else-if="
                      (selectedPhase === 'climber' && rowIndex === 8) ||
                      (selectedPhase !== 'climber' && rowIndex === 7)
                    "
                  >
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
    <!-- <motion.div
      class="purchase-wrapper"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.4, delay: 0.2 } }"
      style="pointer-events: auto"
    > -->
    <motion.div class="purchase-wrapper" style="pointer-events: auto">
      <!-- Climber special price display -->
      <div v-if="selectedPhase === 'climber'" class="climber-price-container">
        <div class="price-step-section">
          <div class="price-header">
            <div class="price-title">Price Description</div>
          </div>
          <div class="price-content">
            <div class="price-row">
              <div class="price-step-header" @click="toggleStep1Expanded">
                <span class="price-step-label">
                  Step 1:
                  <span class="price-amount">${{ firstStepPrice }}</span>
                </span>
                <svg
                  class="arrow-down"
                  :class="{ expanded: step1Expanded }"
                  width="12"
                  height="8"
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
              <div v-show="step1Expanded" class="price-step-desc">
                Pay for the first challenge ${{ firstStepPrice }}.
              </div>
            </div>
            <div class="price-row">
              <div class="price-step-header" @click="toggleStep2Expanded">
                <span class="price-step-label">
                  Step 2:
                  <span class="price-amount">${{ secondStepPrice }}</span>
                  Pay only after passing step 1
                </span>
                <svg
                  class="arrow-down"
                  :class="{ expanded: step2Expanded }"
                  width="12"
                  height="8"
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
              <div v-show="step2Expanded" class="price-step-desc">
                Pay ${{ secondStepPrice }} for the second challenge only after you have successfully
                passed Step 1.
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- Purchase Bar -->
      <div class="purchase-bar">
        <div class="purchase-bar-info">
          <div class="info-block">
            <span class="label">Account size:</span>
            <span class="value">{{ selectedBalance }}</span>
          </div>
          <div class="info-block">
            <span class="label">Price:</span>
            <span class="value">{{ currentPrice }}</span>
          </div>
        </div>
        <ActionButton
          class="purchase-button"
          :text="purchaseButtonText"
          minWidth="3.2rem"
          minHeight="0.56rem"
          :ellipseStyle="1"
          :query="challengeQuery"
          @click="handleBuyChallengeClick"
        />
      </div>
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
          <div v-if="priceCompareStore.loading" class="loading-text">Loading...</div>
          <div v-else-if="priceCompareStore.error" class="error-text">Failed to load data</div>
          <div
            v-else-if="priceCompareStore.priceCompareList.length > 0"
            class="price-comparison-list"
          >
            <div
              v-for="(item, index) in priceCompareStore.priceCompareList"
              :key="index"
              class="price-comparison-item"
            >
              <span class="company-name">{{ item.companyName }}</span>
              <span class="company-price">${{ item.price.toFixed(2) }}</span>
            </div>
          </div>
          <div v-else class="empty-text">No data available</div>
        </div>
      </div>
      <p class="terms-links-wrapper">
        Please Check
        <a class="terms-link" href="#" @click.prevent="handleGoTerms">Terms Of Use</a> For Detailed
        Info
      </p>
    </motion.div>

    <PdfPreviewDialog
      v-model:visible="showPdfDialog"
      :pdf-url="currentPdfUrl"
      :title="currentPdfTitle"
      :confirm-text="t('ADD_CHALLENGE.I_UNDERSTAND')"
      @close="showPdfDialog = false"
    />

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
import { ref, computed, onMounted, watch, nextTick, onUnmounted, watchEffect } from 'vue'
import { motion } from 'motion-v'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useAccountPriceStore } from '@/stores/account-price'
import { usePriceCompareStore } from '@/stores/price-compare'
import { ROUTES } from '@/constants/routes'
import { useAuthStore } from '@/stores/auth-dialog'
import ActionButton from '@/pc/components/common/ActionButton.vue'
import PdfPreviewDialog from '@/pc/components/common/PdfPreviewDialog.vue'
import MobileAccountTable from './MobileAccountTable.vue'
import InfoPopover from '@/pc/components/common/InfoPopover.vue'
import PromotionTag from '@/components/common/PromotionTag.vue'
import { DIALOG_CONFIG } from '@/config/dialog-config'
import { _formatNumberWithCommas } from '@/utils'
import { QuestionFilled } from '@element-plus/icons-vue'
import logoVText from '@/assets/images/logo/logo-v-text.png'
import { trackType3 } from '@/server/api/save-event-tracking-log'

defineOptions({ name: 'AccountSection' })

const { checkIsLogin } = useAuthStore()
const { t } = useI18n()
const router = useRouter()
const accountPriceStore = useAccountPriceStore()
const priceCompareStore = usePriceCompareStore()

const accountSizeLoading = ref(false)
const onePhaseAllData = ref(null)
const twoPhaseAllData = ref(null)
const instantAllData = ref(null)
const climberAllData = ref(null)

const selectedPhase = ref('two-phase')
const selectedVbsType = ref('basic')
const selectedBalance = ref('1K')

const step1Expanded = ref(false)
const step2Expanded = ref(false)
const quickComparison = ref(false)
const priceComparisonExpanded = ref(false)

// Toggle methods for climber price steps
const toggleStep1Expanded = () => {
  step1Expanded.value = !step1Expanded.value
}

const toggleStep2Expanded = () => {
  step2Expanded.value = !step2Expanded.value
}

// 切换价格对比展开状态
const togglePriceComparison = async () => {
  priceComparisonExpanded.value = !priceComparisonExpanded.value

  // 如果是展开状态且没有数据，则获取数据
  if (priceComparisonExpanded.value && priceCompareStore.priceCompareList.length === 0) {
    await fetchPriceCompareList()
  }
}

// 获取价格对比列表
const fetchPriceCompareList = async () => {
  try {
    const challengeType =
      selectedPhase.value === 'one-phase'
        ? 1
        : selectedPhase.value === 'two-phase'
          ? 0
          : selectedPhase.value === 'climber'
            ? 4
            : 3

    const accountSize = currentBalanceValue.value

    await priceCompareStore.fetchPriceCompareList({
      challengeType,
      accountSize
    })
  } catch (error) {
    console.error('Failed to fetch price comparison data:', error)
  }
}

const isMobile = ref(window.innerWidth < 768)

const handleResize = () => {
  isMobile.value = window.innerWidth < 768
  updateTableViewHeight()

  // 如果是快速比对模式，重新计算滚动按钮
  if (quickComparison.value) {
    updateScrollButtonsVisibility()
  }
}

const normalTableRef = ref(null)
const quickTableRef = ref(null)
const tableViewHeight = ref('auto')

const quickTableScrollRef = ref(null)
const showLeftScroll = ref(false)
const showRightScroll = ref(false)

const balanceSelectorRef = ref(null)
const showBalanceLeftScroll = ref(false)
const showBalanceRightScroll = ref(false)

// 弹窗相关状态
const dialogVisible = ref(false)
const currentDialog = ref(null)
const showInfoLoading = ref(false)
const currentTriggerEl = ref(null)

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

const scrollQuickTable = amount => {
  if (quickTableScrollRef.value) {
    quickTableScrollRef.value.scrollBy({ left: amount, behavior: 'smooth' })
  }
}

const handleQuickTableScroll = () => {
  // 只在快速查看模式下处理
  if (!quickComparison.value) return

  const el = quickTableScrollRef.value
  if (!el) return

  const tolerance = 2
  const hasHorizontalScroll = el.scrollWidth > el.clientWidth + tolerance

  // 如果不需要滚动，隐藏所有按钮
  if (!hasHorizontalScroll) {
    showLeftScroll.value = false
    showRightScroll.value = false
    return
  }

  // 需要滚动时，根据滚动位置显示按钮
  showLeftScroll.value = el.scrollLeft > tolerance
  const isAtEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - tolerance
  showRightScroll.value = !isAtEnd
}

// Balance滑动相关方法
const scrollBalance = amount => {
  if (balanceSelectorRef.value) {
    balanceSelectorRef.value.scrollBy({ left: amount, behavior: 'smooth' })
  }
}

const handleBalanceScroll = () => {
  const el = balanceSelectorRef.value
  if (!el) return

  const tolerance = 5
  const hasHorizontalScroll = el.scrollWidth > el.clientWidth + tolerance

  // 如果不需要滚动，隐藏所有按钮
  if (!hasHorizontalScroll) {
    showBalanceLeftScroll.value = false
    showBalanceRightScroll.value = false
    return
  }

  // 需要滚动时，根据滚动位置显示按钮
  showBalanceLeftScroll.value = el.scrollLeft > tolerance
  const isAtEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - tolerance
  showBalanceRightScroll.value = !isAtEnd
}

const updateBalanceScrollButtonsVisibility = () => {
  // 轮询检查DOM是否准备好
  const checkAndUpdate = () => {
    if (balanceSelectorRef.value) {
      handleBalanceScroll()
    } else {
      // 如果DOM还没准备好，继续等待
      setTimeout(checkAndUpdate, 100)
    }
  }

  // 先设置默认状态，假设需要滚动
  showBalanceLeftScroll.value = false
  showBalanceRightScroll.value = true

  nextTick(() => {
    setTimeout(checkAndUpdate, 200) // 增加延迟确保DOM渲染完成
  })
}

const updateScrollButtonsVisibility = () => {
  // 如果不是快速查看模式，直接隐藏按钮
  if (!quickComparison.value) {
    showLeftScroll.value = false
    showRightScroll.value = false
    return
  }

  // 轮询检查DOM是否准备好
  const checkAndUpdate = () => {
    if (quickTableScrollRef.value) {
      handleQuickTableScroll()
    } else if (quickComparison.value) {
      // 如果还是快速查看模式但DOM还没准备好，继续等待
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
      // 获取当前实际的html font-size值，而不是固定的100px
      const currentFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize)
      const heightInRem = tableEl.offsetHeight / currentFontSize
      tableViewHeight.value = `${heightInRem}rem`
    }

    // 如果是快速比对模式，更新滚动按钮可见性
    if (quickComparison.value) {
      updateScrollButtonsVisibility()
    }
  })
}

const transitionName = ref('slide-left')
watch(quickComparison, isQuick => {
  // 添加快速概览埋点
  if (isQuick) {
    trackType3._trackQuickOverview()
  }

  transitionName.value = isQuick ? 'slide-left' : 'slide-right'
  if (isQuick) {
    updateScrollButtonsVisibility()
  } else {
    // 切换到普通模式时立即隐藏滚动按钮
    showLeftScroll.value = false
    showRightScroll.value = false
  }
  updateTableViewHeight()
})

const titleToTypeMap = computed(() => {
  return tableRows.reduce((acc, row) => {
    const title = t(`ACCOUNT_PRICE.TITLES.${row.key}`)
    if (title) {
      acc[title] = row.type
    }
    return acc
  }, {})
})

// 弹窗配置
const dialogConfig = computed(() => {
  if (!currentDialog.value?.type) return DIALOG_CONFIG.default
  return DIALOG_CONFIG[currentDialog.value.type] || DIALOG_CONFIG.default
})

// 显示信息弹窗的方法
const showInfoDialog = async (row, stepIndexOrEvent = null) => {
  if (showInfoLoading.value) return
  try {
    showInfoLoading.value = true

    // 检查是否是 Climber 的特殊弹窗类型
    const isClimberMaxDailyLoss = selectedPhase.value === 'climber' && row.type === 'maxDailyLoss'
    const isClimberMaxTotalLoss = selectedPhase.value === 'climber' && row.type === 'maxTotalLoss'
    const isClimberMinTradingDays =
      selectedPhase.value === 'climber' && row.type === 'minTradingDays'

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
      const isTwo = selectedPhase.value === 'two-phase' ? '_two' : ''
      const isInstant = selectedPhase.value === 'instant' ? '_instant' : ''
      const isClimber = selectedPhase.value === 'climber' ? '_climber' : ''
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

const formatDisplayToBalance = display => {
  const hasK = String(display).includes('K')
  const num = parseInt(String(display).replace('K', ''))
  return hasK ? num * 1000 : num
}
const formatBalanceToDisplay = balance => {
  const num = parseInt(String(balance).toString().replace(/\D/g, ''))
  return num >= 1000 ? `${num / 1000}K` : num.toString()
}

const balanceOptions = computed(() => {
  let currentPhaseFullData = null
  if (selectedPhase.value === 'one-phase' && onePhaseAllData.value) {
    currentPhaseFullData = onePhaseAllData.value
  } else if (selectedPhase.value === 'two-phase' && twoPhaseAllData.value) {
    currentPhaseFullData = twoPhaseAllData.value
  } else if (selectedPhase.value === 'instant' && instantAllData.value) {
    currentPhaseFullData = instantAllData.value
  } else if (selectedPhase.value === 'climber' && climberAllData.value) {
    currentPhaseFullData = climberAllData.value
  }

  if (currentPhaseFullData && currentPhaseFullData.options) {
    return currentPhaseFullData.options.map(option => formatBalanceToDisplay(option.value)) || []
  }
  return ['1K', '2K', '5K', '10K', '25K', '50K', '100K']
})

watch(balanceOptions, () => {
  if (quickComparison.value) {
    updateScrollButtonsVisibility()
  }
  updateBalanceScrollButtonsVisibility()
})

const currentBalanceValue = computed(() => formatDisplayToBalance(selectedBalance.value))

const fetchAllPhaseData = async () => {
  accountSizeLoading.value = true
  try {
    const [onePhaseData, twoPhaseData, instantData, climberData] = await Promise.all([
      accountPriceStore.refreshAccountPriceData({ challengeType: 1 }), // one-phase
      accountPriceStore.refreshAccountPriceData({ challengeType: 0 }), // two-phase
      accountPriceStore.refreshAccountPriceData({ challengeType: 3 }), // instant
      accountPriceStore.refreshAccountPriceData({ challengeType: 4 }) // climber
    ])

    onePhaseAllData.value = JSON.parse(JSON.stringify(onePhaseData))
    twoPhaseAllData.value = JSON.parse(JSON.stringify(twoPhaseData))
    instantAllData.value = JSON.parse(JSON.stringify(instantData))
    climberAllData.value = JSON.parse(JSON.stringify(climberData))

    // 设置默认选中当前阶段的第一个可用账户
    const currentPhaseData =
      selectedPhase.value === 'one-phase'
        ? onePhaseAllData.value
        : selectedPhase.value === 'two-phase'
          ? twoPhaseAllData.value
          : selectedPhase.value === 'climber'
            ? climberAllData.value
            : instantAllData.value

    if (currentPhaseData?.options?.length > 0) {
      selectedBalance.value = formatBalanceToDisplay(currentPhaseData.options[0].value)
    }
  } catch (error) {
    console.error('Error fetching phase data:', error)
    twoPhaseAllData.value = twoPhaseAllData.value || { options: [], homeData: {} }
    onePhaseAllData.value = onePhaseAllData.value || { options: [], homeData: {} }
    instantAllData.value = instantAllData.value || { options: [], homeData: {} }
    climberAllData.value = climberAllData.value || { options: [], homeData: {} }
  } finally {
    accountSizeLoading.value = false
    // 数据加载完成后，如果是快速比对模式，更新滚动按钮状态
    nextTick(() => {
      if (quickComparison.value) {
        updateScrollButtonsVisibility()
      }
    })
  }
}

onMounted(async () => {
  await fetchAllPhaseData()
  if (priceComparisonExpanded.value) {
    await fetchPriceCompareList()
  }
  updateTableViewHeight()
  window.addEventListener('resize', handleResize)
  window.addEventListener('resize', updateScrollButtonsVisibility)
  window.addEventListener('resize', updateBalanceScrollButtonsVisibility)

  // 初始化滚动按钮状态
  if (quickComparison.value) {
    updateScrollButtonsVisibility()
  }
  updateBalanceScrollButtonsVisibility()
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  window.removeEventListener('resize', updateScrollButtonsVisibility)
  window.removeEventListener('resize', updateBalanceScrollButtonsVisibility)
})

// 点击外部关闭价格对比下拉列表
const handleClickOutside = event => {
  if (!event.target.closest('.price-comparison-container')) {
    priceComparisonExpanded.value = false
  }
}

watch(priceComparisonExpanded, isExpanded => {
  if (isExpanded) {
    document.addEventListener('click', handleClickOutside)
  } else {
    document.removeEventListener('click', handleClickOutside)
  }
})

const currentConditionData = computed(() => {
  const balanceKey = currentBalanceValue.value.toString()
  let dataToUse = null
  if (selectedPhase.value === 'one-phase') {
    dataToUse = onePhaseAllData.value?.homeData
  } else if (selectedPhase.value === 'two-phase') {
    dataToUse = twoPhaseAllData.value?.homeData
  } else if (selectedPhase.value === 'instant') {
    dataToUse = instantAllData.value?.homeData
  } else if (selectedPhase.value === 'climber') {
    dataToUse = climberAllData.value?.homeData
  }
  return dataToUse ? dataToUse[balanceKey] || [] : []
})

const tableGridStyle = computed(() => {
  const numCols = currentConditionData.value.length
  if (!numCols) return { gridTemplateColumns: '2fr' }
  return {
    gridTemplateColumns: `2fr repeat(${numCols}, 1fr)`
  }
})

const feesData = computed(() => {
  const data = currentConditionData.value
  if (!data || !data.length) return []
  return data.map(stepData => {
    const feeItem = stepData.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.FEES'))
    return {
      value: feeItem?.value || '-',
      originalPrice: feeItem?.originalPrice || ''
    }
  })
})

const currentPrice = computed(() => feesData.value[0]?.value || '-')

// 判断是否显示PromotionTag标签
const shouldShowPromotionTag = computed(() => {
  return balance => {
    const isPromotionBalance = balance === '5K' || balance === '10K'
    const isNotClimberPhase = selectedPhase.value !== 'climber'
    return isPromotionBalance && isNotClimberPhase
  }
})

// 购买按钮文案：当原生价格为0时显示"免费挑战"
const purchaseButtonText = computed(() => {
  const raw = Number(
    String(currentPrice.value)
      .toString()
      .replace(/[^\d.]/g, '')
  )
  return raw === 0 ? t('ADD_CHALLENGE.BUTTON.FREE_CHALLENGE') : t('HOME.ACCOUNTSIZE.BUY_CHALLENGE')
})

const profitTarget = computed(() => {
  const data = currentConditionData.value
  if (!data || !data.length) return []
  return data.map(stepData => {
    const item = stepData.items.find(item => item.title === t('ACCOUNT_PRICE.TITLES.PROFIT_TARGET'))
    return item?.value || '-'
  })
})

const maxDailyLoss = computed(() => {
  const data = currentConditionData.value
  if (!data || !data.length) return []
  return data.map(stepData => {
    const item = stepData.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS')
    )
    return item?.value || '-'
  })
})

const maxTotalLoss = computed(() => {
  const data = currentConditionData.value
  if (!data || !data.length) return []
  return data.map(stepData => {
    const item = stepData.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS')
    )
    return item?.value || '-'
  })
})

const minTradingDays = computed(() => {
  const data = currentConditionData.value
  if (!data || !data.length) return []
  return data.map(stepData => {
    const item = stepData.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.MIN_TRADING_DAYS')
    )
    return item?.value || '-'
  })
})

const floatingLoss = computed(() => {
  const data = currentConditionData.value
  if (!data || !data.length) return []
  return data.map(() => {
    return '1%'
  })
})

const tradingPeriod = computed(() => {
  const data = currentConditionData.value
  if (!data || !data.length) return []
  return data.map(stepData => {
    const item = stepData.items.find(
      item => item.title === t('ACCOUNT_PRICE.TITLES.TRADING_PERIOD')
    )
    return item?.value || 'Unlimited'
  })
})

const currentPhaseOptionsList = computed(() => {
  if (selectedPhase.value === 'one-phase' && onePhaseAllData.value) {
    return onePhaseAllData.value.options || []
  } else if (selectedPhase.value === 'two-phase' && twoPhaseAllData.value) {
    return twoPhaseAllData.value.options || []
  } else if (selectedPhase.value === 'instant' && instantAllData.value) {
    return instantAllData.value.options || []
  } else if (selectedPhase.value === 'climber' && climberAllData.value) {
    return climberAllData.value.options || []
  }
  return []
})

const getCurrentOption = computed(() => {
  if (!selectedBalance.value || currentPhaseOptionsList.value.length === 0) return null
  return currentPhaseOptionsList.value.find(
    option => formatBalanceToDisplay(option.value) === selectedBalance.value
  )
})

const firstStepPrice = computed(() => {
  if (selectedPhase.value !== 'climber') return ''
  const currentOption = getCurrentOption.value
  return currentOption?.firstStepPrice || '...'
})

const secondStepPrice = computed(() => {
  if (selectedPhase.value !== 'climber') return ''
  const currentOption = getCurrentOption.value
  return currentOption?.secondStepPrice || '...'
})

// 处理挑战步数选择的点击事件
const handlePhaseClick = phaseValue => {
  if (phaseValue === selectedPhase.value) return // 如果选择的是当前已选中的，不执行操作

  // 添加挑战类型选择埋点 - 传递实际的challengeType数值
  const challengeTypeId =
    phaseValue === 'one-phase'
      ? 1
      : phaseValue === 'two-phase'
        ? 0
        : phaseValue === 'climber'
          ? 4
          : 3
  trackType3._trackChallengeType(challengeTypeId.toString())

  // 更新选中的阶段
  selectedPhase.value = phaseValue
}

watch(selectedPhase, (newValue, oldValue) => {
  if (newValue && newValue !== oldValue) {
    if (newValue === 'instant') {
      selectedVbsType.value = 'pro'
    }
    if (selectedPhase.value === 'two-phase' && selectedBalance.value === '1K') {
      selectedVbsType.value = 'basic'
    }

    const newPhaseFullData =
      newValue === 'one-phase'
        ? onePhaseAllData.value
        : newValue === 'two-phase'
          ? twoPhaseAllData.value
          : newValue === 'climber'
            ? climberAllData.value
            : instantAllData.value

    if (newPhaseFullData && newPhaseFullData.options && newPhaseFullData.options.length > 0) {
      // 优先检查当前选择的账户是否在新阶段中可用
      const currentBalanceIsValid = newPhaseFullData.options.some(
        opt => formatBalanceToDisplay(opt.value) === selectedBalance.value
      )

      // 如果当前账户不可用，则选择新阶段的第一个可用账户
      if (!currentBalanceIsValid) {
        selectedBalance.value = formatBalanceToDisplay(newPhaseFullData.options[0].value)
      }
    }

    // reset climber price expansion
    step1Expanded.value = false
    step2Expanded.value = false

    // 更新滚动按钮状态
    if (quickComparison.value) {
      nextTick(() => {
        updateScrollButtonsVisibility()
      })
    }

    // 确保展开状态并刷新数据
    priceComparisonExpanded.value = true
    fetchPriceCompareList()
  }
})

// 处理VBS类型选择的点击事件
const handleVbsTypeClick = vbsValue => {
  if (vbsValue === selectedVbsType.value) return // 如果选择的是当前已选中的，不执行操作

  // 添加挑战类型选择埋点 - 传递实际的accountType值
  trackType3._trackChallengeType(vbsValue)

  // 更新选中的VBS类型
  selectedVbsType.value = vbsValue
}

// 处理余额选择的点击事件
const handleBalanceClick = balanceValue => {
  if (balanceValue === selectedBalance.value) return // 如果选择的是当前已选中的，不执行操作

  // 添加账户余额选择埋点 - 传递实际的余额数值
  const balanceNumValue = formatDisplayToBalance(balanceValue)
  trackType3._trackChallengePrice(balanceNumValue.toString())

  // 更新选中的余额
  selectedBalance.value = balanceValue
}

// 监听账户大小变化
watch(selectedBalance, (newValue, oldValue) => {
  if (newValue && newValue !== oldValue) {
    // 确保展开状态并刷新数据
    priceComparisonExpanded.value = true
    if (selectedPhase.value === 'two-phase' && selectedBalance.value === '1K') {
      selectedVbsType.value = 'basic'
    }
    fetchPriceCompareList()
  }
})

// 监听账户类型变化
watch(selectedVbsType, (newValue, oldValue) => {
  if (newValue && newValue !== oldValue) {
    // 确保展开状态并刷新数据
    priceComparisonExpanded.value = true
    fetchPriceCompareList()
  }
})

const goToChallenge = () => {
  if (!checkIsLogin()) return
  const params = {
    challengeType:
      selectedPhase.value === 'one-phase'
        ? 1
        : selectedPhase.value === 'two-phase'
          ? 0
          : selectedPhase.value === 'climber'
            ? 4
            : 3,
    accountType: selectedVbsType.value,
    balance: currentBalanceValue.value
  }
  router.push({ name: ROUTES.PC.ADD_CHALLENGE, query: params })
}

const showPdfDialog = ref(false)
const currentPdfUrl = ref('')
const currentPdfTitle = ref('')
const challengeTypePdfMap = {
  0: '/Vprop Trader 2-Step Account PTC (Updated 18082025).pdf',
  1: '/Vprop Trader 1-Step Account PTC (Updated 18082025).pdf',
  3: '/Vprop Trader Instant Account PTC (Updated 14082025).pdf',
  4: '/Vprop Trader Climber Account PTC (Updated 14082025).pdf'
}
const currentChallengeType = computed(() => {
  return selectedPhase.value === 'one-phase'
    ? 1
    : selectedPhase.value === 'two-phase'
      ? 0
      : selectedPhase.value === 'climber'
        ? 4
        : 3
})

const challengeQuery = computed(() => ({
  challengeType: currentChallengeType.value,
  accountType: selectedVbsType.value,
  balance: currentBalanceValue.value
}))

const handleBuyChallengeClick = () => {
  // 添加购买挑战埋点
  trackType3._trackBuyChallenge()
}

const handleGoTerms = () => {
  const pdfFileName =
    challengeTypePdfMap[currentChallengeType.value] ||
    '/VProp Trader Terms and Conditions (Updated 21072025).pdf'
  currentPdfUrl.value = pdfFileName
  currentPdfTitle.value = t('HOME.TERMS.TERMS_OF_USE')
  showPdfDialog.value = true
}

const stepSubtitleMap = computed(() => ({
  instant: { 0: '' },
  'one-phase': { 0: 'Evaluation', 1: '' },
  'two-phase': { 0: 'Challenge', 1: 'Evaluation', 2: '' },
  climber: { 0: 'Warm up', 1: 'Step up', 2: '' }
}))

const getStepTitle = index => {
  // 如果是最后一步（Funded Account步骤），不显示Step标题
  if (index === currentConditionData.value.length - 1) {
    return 'Funded Account'
  }
  return `Step ${index + 1}`
}
const getStepSubtitle = index => stepSubtitleMap.value[selectedPhase.value]?.[index] || ''

// 根据标题获取对应的表格行配置
const getTableRowByTitle = title => {
  const titleToKeyMap = {
    Fees: 'FEES',
    'Step 1 Fees': 'FEES',
    'Step 2 Fees': 'FEES',
    'Refundable Fee': 'REFUNDABLE_FEE',
    'Profit Target': 'PROFIT_TARGET',
    'Max Daily Loss': 'MAX_DAILY_LOSS',
    'Max Total Loss': 'MAX_TOTAL_LOSS',
    'Minimum Trading Days': 'MIN_TRADING_DAYS',
    'Total Period': 'TOTAL_PERIOD'
  }

  const key = titleToKeyMap[title]
  return tableRows.find(row => row.key === key) || { key: '', type: '' }
}

const mobileTableDataWithSubtitle = computed(() => {
  const data = currentConditionData.value
  if (!data || !data.length) return []

  const mapping = titleToTypeMap.value

  return data.map((step, index) => ({
    ...step,
    subtitle: getStepSubtitle(index),
    items: step.items.map(item => ({
      ...item,
      type: mapping[item.title] || ''
    }))
  }))
})

const quickComparisonData = computed(() => {
  // For Climber phase, we need different row structure
  const isClimber = selectedPhase.value === 'climber'

  const rows = isClimber
    ? [
        { title: 'Account Size' },
        { title: 'Step 1 Fees' },
        { title: 'Step 2 Fees' },
        { title: 'Profit Target' },
        { title: 'Max Daily Loss' },
        { title: 'Max Total Loss' },
        { title: 'Minimum Trading Days' },
        { title: 'Total Period' },
        { title: 'Refundable Fee' }
      ]
    : [
        { title: 'Account Size' },
        { title: 'Fees' },
        { title: 'Profit Target' },
        { title: 'Max Daily Loss' },
        { title: 'Max Total Loss' },
        { title: 'Minimum Trading Days' },
        { title: 'Total Period' },
        { title: 'Refundable Fee' }
      ]

  // Get all available balances for current phase
  const availableBalances = balanceOptions.value

  availableBalances.forEach(balanceDisplay => {
    const balanceValue = formatDisplayToBalance(balanceDisplay)
    const balanceKey = balanceValue.toString()

    let dataToUse = null
    if (selectedPhase.value === 'one-phase') {
      dataToUse = onePhaseAllData.value?.homeData
    } else if (selectedPhase.value === 'two-phase') {
      dataToUse = twoPhaseAllData.value?.homeData
    } else if (selectedPhase.value === 'instant') {
      dataToUse = instantAllData.value?.homeData
    } else if (selectedPhase.value === 'climber') {
      dataToUse = climberAllData.value?.homeData
    }

    const conditionData = dataToUse ? dataToUse[balanceKey] || [] : []

    // Account Size
    rows[0][balanceDisplay] = `$${balanceDisplay}`

    if (isClimber) {
      // For Climber: Step 1 Fees
      const step1FeeItem = conditionData[0]?.items?.find(
        item => item.title === t('ACCOUNT_PRICE.TITLES.FEES')
      )
      rows[1][balanceDisplay] = step1FeeItem?.value || '-'

      // For Climber: Step 2 Fees
      const step2FeeItem = conditionData[1]?.items?.find(
        item => item.title === t('ACCOUNT_PRICE.TITLES.FEES')
      )
      rows[2][balanceDisplay] = step2FeeItem?.value || '-'

      // Profit Target - take first step
      const profitItem = conditionData[0]?.items?.find(
        item => item.title === t('ACCOUNT_PRICE.TITLES.PROFIT_TARGET')
      )
      rows[3][balanceDisplay] = profitItem?.value || '-'

      // Max Daily Loss - take first step
      const dailyLossItem = conditionData[0]?.items?.find(
        item => item.title === t('ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS')
      )
      rows[4][balanceDisplay] = dailyLossItem?.value || '-'

      // Max Total Loss - take first step
      const totalLossItem = conditionData[0]?.items?.find(
        item => item.title === t('ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS')
      )
      rows[5][balanceDisplay] = totalLossItem?.value || '-'

      // Min Trading Days - take first step
      const tradingDaysItem = conditionData[0]?.items?.find(
        item => item.title === t('ACCOUNT_PRICE.TITLES.MIN_TRADING_DAYS')
      )
      rows[6][balanceDisplay] = tradingDaysItem?.value || '-'

      // Trading Period - take first step
      const periodItem = conditionData[0]?.items?.find(
        item => item.title === t('ACCOUNT_PRICE.TITLES.TRADING_PERIOD')
      )
      rows[7][balanceDisplay] = periodItem?.value || 'Unlimited'

      // Refundable Fee - get from options data (price field which is step1 + step2)
      const currentOption = getCurrentOption.value
      if (currentOption && formatBalanceToDisplay(currentOption.value) === balanceDisplay) {
        rows[8][balanceDisplay] = `$${currentOption.price}`
      } else {
        // Fallback: find the option for this balance
        const option = currentPhaseOptionsList.value.find(
          opt => formatBalanceToDisplay(opt.value) === balanceDisplay
        )
        rows[8][balanceDisplay] = option ? `$${option.price}` : '-'
      }
    } else {
      // For other phases: regular logic
      // Fees - take first step fee
      const feeItem = conditionData[0]?.items?.find(
        item => item.title === t('ACCOUNT_PRICE.TITLES.FEES')
      )
      rows[1][balanceDisplay] = feeItem?.value || '-'
      rows[1][`${balanceDisplay}_originalPrice`] = feeItem?.originalPrice || ''

      // Profit Target - take first step
      const profitItem = conditionData[0]?.items?.find(
        item => item.title === t('ACCOUNT_PRICE.TITLES.PROFIT_TARGET')
      )
      rows[2][balanceDisplay] = profitItem?.value || '-'

      // Max Daily Loss - take first step
      const dailyLossItem = conditionData[0]?.items?.find(
        item => item.title === t('ACCOUNT_PRICE.TITLES.MAX_DAILY_LOSS')
      )
      rows[3][balanceDisplay] = dailyLossItem?.value || '-'

      // Max Total Loss - take first step
      const totalLossItem = conditionData[0]?.items?.find(
        item => item.title === t('ACCOUNT_PRICE.TITLES.MAX_TOTAL_LOSS')
      )
      rows[4][balanceDisplay] = totalLossItem?.value || '-'

      // Min Trading Days - take first step
      const tradingDaysItem = conditionData[0]?.items?.find(
        item => item.title === t('ACCOUNT_PRICE.TITLES.MIN_TRADING_DAYS')
      )
      rows[5][balanceDisplay] = tradingDaysItem?.value || '-'

      // Trading Period - take first step
      const periodItem = conditionData[0]?.items?.find(
        item => item.title === t('ACCOUNT_PRICE.TITLES.TRADING_PERIOD')
      )
      rows[6][balanceDisplay] = periodItem?.value || 'Unlimited'

      // Refundable Fee - same as Fees (last row)
      rows[7][balanceDisplay] = feeItem?.value || '-'
    }
  })

  return rows
})

const quickTableGridStyle = computed(() => {
  const numCols = balanceOptions.value.length
  if (!numCols) return { gridTemplateColumns: '2fr' }
  return {
    gridTemplateColumns: `2fr repeat(${numCols}, 1fr)`
  }
})

const verticalLineStyles = computed(() => {
  const numCols = currentConditionData.value.length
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
</script>
<style lang="scss" scoped>
.account-section {
  position: relative;
  margin: 1rem auto;
  color: #fff;
  text-align: center;
  max-width: 16rem;

  // &::before {
  //   position: absolute;
  //   bottom: 2.5rem;
  //   left: -6.02rem;
  //   width: 6.02rem;
  //   height: 6.01rem;
  //   background: #4b87ff;
  //   content: '';
  //   border-radius: 6.02rem;
  //   filter: blur(3.32rem);
  // }

  // &::after {
  //   position: absolute;
  //   right: -6.02rem;
  //   bottom: 2.5rem;
  //   width: 6.02rem;
  //   height: 6.01rem;
  //   background: #4b87ff;
  //   content: '';
  //   border-radius: 6.02rem;
  //   filter: blur(3.32rem);
  // }
}

.title-container {
  margin-bottom: 0.32rem;

  .section-title {
    // background: linear-gradient(91deg, #fff 0%, #93b7ff 51.88%, #fff 80.47%);
    background: #fff;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 0.2rem;

    .logo-in-text {
      display: inline-block;
      width: auto;
      height: 0.4rem;
      margin: 0 0.05rem;
      vertical-align: middle;
    }

    .challenge-text {
      background: #fff;
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }

  .section-subtitle {
    margin: 0 auto;
    max-width: 9.6rem;
  }
}

.selectors-wrapper {
  display: flex;
  flex-flow: row nowrap;
  justify-content: center;
  align-items: center;
  gap: 0.24rem;
  margin-bottom: 0.2rem;

  @media (width <= 768px) {
    flex-flow: column nowrap;
    gap: 0.15rem;
  }
}

.features-wrapper {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 0.2rem;
  width: 100%;
  max-width: 12rem;
  margin: 0 auto 0.2rem;
}

.phase-selector,
.type-selector,
.balance-selector {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0.08rem 0.16rem;
  background: rgb(147 157 255 / 8%);
  gap: 0.24rem;
  border-radius: 0.56rem;
  border: 0.01rem solid rgb(76 84 100 / 50%);
}

.phase-option,
.type-option,
.balance-option {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 0.35rem;
  padding: 0.06rem 0;
  background: transparent;
  color: $primary-light-blue;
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

    // border: 0.01rem solid rgb(59 118 236 / 20%);
    border: 0.02rem solid #516da7;
  }
}

.balance-option-wrapper {
  position: relative; /* 为每个选项提供定位上下文 */
  flex-shrink: 0;
  white-space: nowrap;
  min-width: fit-content;
  z-index: 1; /* 确保选项本身不被遮挡 */

  .promotion-tag-wrapper {
    margin: -0.05rem 0 0 -0.25rem;
    transform: scale(0.7);
  }
}

.balance-option {
  flex-shrink: 0;
  white-space: nowrap;
  min-width: fit-content;
}

.balance-container {
  position: relative; /* 作为绝对定位标签的最外层定位上下文 */
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  max-width: 5rem;
  background: rgb(147 157 255 / 8%);
  gap: 0.16rem;
  border-radius: 0.56rem;
  border: 0.01rem solid rgb(76 84 100 / 50%);
  overflow: visible; /* 确保容器不遮挡标签 */
}

.balance-selector-wrapper {
  flex: 1;
  min-width: 0;
  max-width: 5rem;
  height: 0.5rem;
  overflow: visible; /* 确保标签可以显示在容器外 */
  padding-bottom: 0.4rem; /* 为PromotionTag预留空间 */
}

.balance-selector {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  width: 100%;
  height: 1rem;
  margin-top: -0.25rem;
  background: transparent;
  overflow: visible auto; /* Y轴允许溢出显示确保PromotionTag可见，X轴滚动 */
  scrollbar-width: none;
  -ms-overflow-style: none;
  flex-wrap: nowrap;
  border: none;
  border-radius: 0;

  &::-webkit-scrollbar {
    display: none;
  }
}

.features-container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.24rem;
  flex-wrap: wrap;
}

.feature-toggle {
  display: flex;
  align-items: center;
  color: $primary-light-blue;
  font-size: 0.12rem;
  font-weight: 400;
  text-align: center;
  gap: 0.08rem;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;

  .checkmark-icon {
    color: $primary-light-blue;
  }
}

.table-container {
  position: relative;
  margin: 0 auto;
  max-width: 11.6rem;
  overflow: hidden;
  border-radius: 0.2rem;

  // border: 0.01rem solid rgb(255 255 255 / 0%);
  border: 1px solid rgb(76 84 100 / 50%);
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

  // flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0.14rem 0.3rem;
  align-self: stretch;
  min-height: 0.6rem;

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

    .arrow-down {
      width: 0.1rem;
      height: 0.1rem;
    }

    .info-icon {
      margin: 0;
      color: $primary-light-blue;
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
  // padding: 0.4rem 0.3rem;
  flex-direction: column;
  color: #fff;

  &:first-child {
    // justify-content: flex-start;
    align-items: flex-start;
    font-size: 0.28rem;
    font-weight: 600;
    text-align: left;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
  }

  p {
    font-size: 0.28rem;
    font-weight: 600;
    text-align: center;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
  }

  .step-subtitle {
    color: $primary-light-blue;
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
  color: $primary-light-blue;
  font-size: 0.14rem;
  margin-left: 0.08rem;
}

.purchase-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
  padding-bottom: 0.2rem;

  // 确保所有子元素都能接收点击事件
  pointer-events: auto;
}

.purchase-bar {
  display: flex;

  // justify-content: space-between;
  justify-content: center;
  align-items: center;
  width: 100%;
  max-width: 11.6rem;
  margin: -0.2rem auto 0;

  // background: linear-gradient(
  //   180deg,
  //   rgb(147 157 255 / 12%) 0%,
  //   rgb(204 228 255 / 4%) 59.38%,
  //   rgb(147 157 255 / 12%) 100%
  // );
  // border: 1px solid rgb(76 84 100 / 50%);
  // border-radius: 0.16rem;

  @media (width <= 768px) {
    flex-direction: column;
    gap: 0.2rem;
  }

  &-info {
    display: flex;
    gap: 2rem;
    justify-content: center;
    align-items: baseline;
    color: #fff;
    margin-right: 2rem;

    @media (width <= 768px) {
      // justify-content: space-between;
      justify-content: center;
      margin-right: 0;
      width: 100%;
      gap: 0.3rem;
    }
  }

  .purchase-button {
    margin: 0;
  }
}

.info-block {
  display: flex;
  align-items: baseline;
  gap: 0.1rem;
  white-space: nowrap;

  .label {
    color: $primary-light-blue;
    font-size: 0.24rem;
    font-weight: 500;
    line-height: 1;
  }

  .value {
    color: #fff;
    font-size: 0.42rem;
    font-weight: 700;
    line-height: 1;
  }
}

.climber-price-container {
  width: 100%;
  max-width: 5.4rem;
  margin: 0 auto 0.2rem;

  .price-step-section {
    width: 100%;

    // background: rgb(255 255 255 / 8%);
    border-radius: 0.16rem;

    // backdrop-filter: blur(20px);
    background: linear-gradient(
      180deg,
      rgb(147 157 255 / 8%) 0%,
      rgb(204 228 255 / 2%) 59.38%,
      rgb(147 157 255 / 8%) 100%
    );
  }

  .price-header {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0.2rem 0.24rem;

    .price-title {
      color: #fff;
      font-size: 0.2rem;
      font-weight: 700;
      text-align: center;
    }
  }

  .price-content {
    padding: 0 0.24rem 0.2rem;

    .price-row {
      margin-bottom: 0.12rem;

      &:last-child {
        margin-bottom: 0;
      }

      .price-step-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        cursor: pointer;
        padding: 0.08rem 0;
        transition: all 0.2s ease;

        &:hover {
          opacity: 0.8;
        }

        .arrow-down {
          width: 0.16rem;
          height: 0.16rem;
          color: rgb(255 255 255 / 60%);
          font-size: 0.16rem;
          transform: rotate(0deg);
          transition: transform 0.3s ease;

          &.expanded {
            transform: rotate(180deg);
          }
        }
      }

      .price-step-label {
        flex: 1;
        color: #fff;
        font-size: 0.18rem;
        font-weight: 600;
        text-align: left;

        .price-amount {
          margin: 0 0.04rem;
          color: #3b82f6;
          font-weight: 700;
        }
      }

      .price-step-desc {
        color: rgb(255 255 255 / 80%);
        font-size: 0.14rem;
        font-weight: normal;
        line-height: 1.4;
        margin-top: 0.12rem;
        padding-left: 0.12rem;
        border-left: 3px solid rgb(255 255 255 / 20%);
        text-align: left;
      }
    }
  }
}

.price-display {
  color: #3b82f6;
  font-size: 0.36rem;
  font-weight: 700;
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

.quick-comparison-switch {
  position: absolute;
  right: 0.2rem;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  color: $primary-light-blue;
  font-size: 0.14rem;
  font-weight: 400;
  text-align: center;
  gap: 0.1rem;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;

  span {
    margin-right: 0.08rem;
  }

  :deep(.el-switch) {
    --el-switch-on-color: #3b76ec;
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

  //   margin: 0 auto;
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

  .ellipse {
    position: absolute;
    bottom: -0.24rem;
    left: -0.4167rem;
    width: 1.29rem;
    height: 1.29rem;
    background: #6daaff;
    filter: blur(0.74rem);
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

        // border-top: 1px solid;
        // border-image-slice: 1;
        // border-image-source: linear-gradient(
        //   to right,
        //   transparent 0%,
        //   rgb(255 255 255 / 50%) 15%,
        //   rgb(255 255 255 / 50%) 85%,
        //   transparent 100%
        // );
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

        &::after {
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
          color: $primary-light-blue;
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

  .quick-table-row:not(.quick-table-header-row) .quick-table-cell {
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

    .price-original {
      margin-left: 0;
    }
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

.balance-scroll-button {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 0.4rem;
  height: 0.4rem;
  border-radius: 50%;

  // background: rgb(255 255 255 / 15%);
  // border: 1px solid rgb(255 255 255 / 25%);
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(5px);
  flex-shrink: 0;

  &:hover {
    // background: rgb(59 130 246 / 60%);
    // border-color: rgb(59 130 246 / 40%);
    background: rgb(255 255 255 / 15%);
  }

  svg {
    width: 0.24rem;
    height: 0.24rem;
  }
}

.table-view-container {
  position: relative;
  margin-bottom: 0.4rem;
  transition: height 0.3s ease-in-out;
  display: flex;
  justify-content: center;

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
    opacity: 0.8;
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
    opacity: 0.8;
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
  color: $primary-light-blue;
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

  .loading-text,
  .error-text,
  .empty-text {
    padding: 0.08rem 0;
    color: #fff;
    font-size: 0.12rem;
    text-align: center;
  }

  .error-text {
    color: #f44;
  }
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
</style>
