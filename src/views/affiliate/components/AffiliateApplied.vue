<template>
  <div class="affiliate-applied">
    <!-- 佣金信息卡片 -->
    <div class="commission-card" :class="levelClass">
      <!-- 可提现佣金和级别 -->
      <div class="commission-info">
        <div class="withdrawable-commission">
          <div class="label">{{ t('AFFILIATE.APPLIED.WITHDRAWABLE_COMMISSION') }}</div>
          <div class="amount">$ {{ cashableCommission }}</div>
          <van-button
            class="withdraw-btn"
            @click="handleWithdraw"
            :loading="withdrawLoading"
            :disabled="withdrawLoading"
          >
            <span class="withdraw-btn-text"> {{ t('AFFILIATE.APPLIED.WITHDRAW_TO_WALLET') }}</span>
            <van-icon class="withdraw-btn-icon" name="arrow" />
          </van-button>
        </div>

        <div class="commission-level">
          <div class="label">
            {{ t('AFFILIATE.APPLIED.COMMISSION_LEVEL') }}
            <!-- <van-icon
              name="question-o"
              class="help-icon"
              @click.stop="showLevelInfoDialog = true"
            /> -->
          </div>
          <div class="level" :class="levelClass">
            <img :src="getLevelIcon" class="level-icon" :alt="commissionLevel" />
            <span class="level-name">{{ formatCommissionLevelDisplay }}</span>
          </div>
          <van-button class="level-detail-btn" @click.stop="showLevelInfoDialog = true">
            <span class="level-detail-btn-text"> {{ t('AFFILIATE.APPLIED.LEVEL_DETAIL') }}</span>
            <van-icon class="level-detail-btn-icon" name="arrow" />
          </van-button>
        </div>

        <!-- 下个月佣金等级提示 -->
        <!-- <div v-if="nextMonthLevel" class="next-level-hint">
          {{ t('AFFILIATE.APPLIED.YOU_HAVE_REACHED_THIS_INCOME_LEVEL_THIS_MONTH', { level: nextMonthLevel }) }}
        </div> -->
      </div>
    </div>

    <!-- 邀请按钮和工具区域 -->
    <div class="invite-tools-container">
      <van-button
        type="primary"
        class="invite-btn"
        @click="handleInvite"
        v-clipboard="'invite-link-text'"
      >
        {{ t('AFFILIATE.APPLIED.INVITE') }}
      </van-button>

      <div class="tools-options">
        <div class="option-wrapper">
          <div class="option" @click="handleToolOption('link')" v-clipboard="'invite-link-text'">
            <span>{{ t('AFFILIATE.APPLIED.REFERRAL_LINKS') }}</span>
            <div class="option-icon link-icon"></div>
          </div>
        </div>
        <div class="divider"></div>
        <div class="option-wrapper">
          <div class="option" @click="handleToolOption('qr')">
            <span>{{ t('AFFILIATE.APPLIED.QR_CODE') }}</span>
            <div class="option-icon qr-icon"></div>
          </div>
        </div>
        <div class="divider"></div>
        <div class="option-wrapper">
          <div class="option" @click="handleToolOption('poster')">
            <span>{{ t('AFFILIATE.APPLIED.POSTER') }}</span>
            <div class="option-icon poster-icon"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- 隐藏元素用于存储邀请链接 -->
    <div style="display: none">
      <div class="invite-link-text">{{ inviteLink }}</div>
    </div>

    <!-- 佣金详情区域 -->
    <div class="commission-section">
      <!-- 切换标签组件 -->
      <div class="commission-tabs">
        <div
          class="tab-item"
          :class="{ active: activeCommissionTab === 'details' }"
          @click="activeCommissionTab = 'details'"
        >
          {{ t('AFFILIATE.APPLIED.COMMISSION_DETAILS') }}
        </div>
        <div
          class="tab-item"
          :class="{ active: activeCommissionTab === 'history' }"
          @click="activeCommissionTab = 'history'"
        >
          {{ t('AFFILIATE.APPLIED.COMMISSION_WITHDRAWAL_HISTORY') }}
        </div>
      </div>

      <!-- 佣金详情内容 -->
      <div v-if="activeCommissionTab === 'details'">
        <!-- 查询筛选部分 -->
        <div class="filter-data-container">
          <div class="filter-section">
            <div class="filter-inputs">
              <div class="filter-row">
                <div class="filter-label">{{ t('AFFILIATE.APPLIED.DATE') }}</div>
                <div class="date-range">
                  <div class="custom-field" @click="showStartPicker = true">
                    <van-field
                      class="filter-input date-input"
                      v-model="startDate"
                      readonly
                      :placeholder="t('AFFILIATE.APPLIED.START_DATE')"
                    />
                    <div v-if="startDate" class="clear-icon" @click.stop="clearStartDate">
                      <van-icon name="clear" />
                    </div>
                  </div>
                  <span class="separator">-</span>
                  <div class="custom-field" @click="showEndPicker = true">
                    <van-field
                      class="filter-input date-input"
                      v-model="endDate"
                      readonly
                      :placeholder="t('AFFILIATE.APPLIED.END_DATE')"
                    />
                    <div v-if="endDate" class="clear-icon" @click.stop="clearEndDate">
                      <van-icon name="clear" />
                    </div>
                  </div>
                </div>
              </div>

              <div class="filter-row">
                <div class="filter-label">{{ t('AFFILIATE.APPLIED.ACCOUNT') }}</div>
                <van-field
                  class="filter-input account-input"
                  v-model="accountInput"
                  placeholder=""
                  clearable
                />
              </div>
            </div>

            <van-button
              class="search-btn"
              type="primary"
              @click="handleSearch"
              :loading="searchLoading"
              loading-text=""
            >
              {{ t('AFFILIATE.APPLIED.SEARCH') }}
            </van-button>
          </div>

          <!-- 佣金数据展示部分 -->
          <div class="data-display">
            <div class="data-row">
              <div class="data-col">
                <div class="data-label">{{ t('AFFILIATE.APPLIED.SALES_QUANTITY') }}:</div>
                <div class="data-value sales-quantity">{{ commissionLogData.salesNum || 0 }}</div>
              </div>
              <div class="data-col">
                <div class="data-label">{{ t('AFFILIATE.APPLIED.SALES_AMOUNT') }}:</div>
                <div class="data-value sales-amount">
                  $ {{ commissionLogData.salesAmount || 0 }}
                </div>
              </div>
            </div>
            <div class="data-row">
              <div class="data-col">
                <div class="data-label">{{ t('AFFILIATE.APPLIED.INVITED_USERS') }}:</div>
                <div class="data-value invited-users">{{ commissionLogData.inviteNum || 0 }}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="section-header">
          <div class="view-more" @click="goToCommissionDetails">
            {{ t('AFFILIATE.APPLIED.DETAILS') }} >
          </div>
        </div>

        <div
          class="commission-details"
          v-loading="{
            show: pageLoading || commissionLogLoading,
            height: '108px'
          }"
          v-no-data="{
            show: !pageLoading && noCommissionLogDetailsData,
            plain: true
          }"
        >
          <div
            class="commission-list"
            v-if="commissionLogData.records && commissionLogData.records.length > 0"
          >
            <!-- 使用v-for渲染记录 -->
            <div
              v-for="(record, index) in commissionLogData.records.slice(0, maxDisplayRecords)"
              :key="'commission-' + index"
              class="commission-item"
            >
              <!-- 日期行 -->
              <div class="details-row">
                <div class="details-label">{{ t('AFFILIATE.APPLIED.DATE') }}:</div>
                <div class="details-value">{{ record?.createTime }}</div>
              </div>

              <!-- 账号和产品行：两列显示 -->
              <div class="details-row two-col">
                <div class="details-col">
                  <div class="details-label">{{ t('AFFILIATE.APPLIED.ACCOUNT') }}:</div>
                  <div class="details-value">{{ record?.email }}</div>
                </div>
                <div class="details-col details-col-2">
                  <div class="details-label">{{ t('AFFILIATE.APPLIED.BILL_PRODUCT') }}:</div>
                  <div class="details-value">{{ record?.productBalance }}</div>
                </div>
              </div>

              <!-- 账单金额行 -->
              <div class="details-row">
                <div class="details-label">{{ t('AFFILIATE.APPLIED.BILL_AMOUNT') }}:</div>
                <div class="details-value">{{ record?.billAmount }}</div>
              </div>

              <!-- 佣金类型行 -->
              <div class="details-row">
                <div class="details-label">{{ t('AFFILIATE.APPLIED.COMMISSION_TYPE') }}:</div>
                <div class="details-value">{{ getCommissionTypeText(record?.type) }}</div>
              </div>

              <!-- 佣金率和佣金行：两列显示 -->
              <div class="details-row two-col">
                <div class="details-col">
                  <div class="details-label">{{ t('AFFILIATE.APPLIED.COMMISSION_RATE') }}:</div>
                  <div class="details-value">{{ (record.commissionRate ?? 0) * 100 }}%</div>
                </div>
                <div class="details-col details-col-2">
                  <div class="details-label">{{ t('AFFILIATE.APPLIED.COMMISSION') }}:</div>
                  <div class="details-value">{{ record?.commission }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 佣金提现历史内容 -->
      <div v-if="activeCommissionTab === 'history'">
        <div class="section-header">
          <div class="view-more" @click="goToWithdrawHistory">
            {{ t('AFFILIATE.APPLIED.DETAILS') }} >
          </div>
        </div>

        <div
          class="commission-details"
          v-loading="pageLoading || commissionWithdrawLogLoading"
          v-no-data="{
            show: !pageLoading && noCommissionWithdrawLogData,
            plain: true
          }"
        >
          <div
            class="commission-list"
            v-if="commissionWithdrawLogData.records && commissionWithdrawLogData.records.length > 0"
          >
            <!-- 使用v-for渲染记录 -->
            <div
              v-for="(record, index) in commissionWithdrawLogData.records.slice(
                0,
                maxDisplayRecords
              )"
              :key="'withdraw-' + index"
              class="commission-item"
            >
              <div class="details-row">
                <div class="details-label">{{ t('AFFILIATE.APPLIED.DATE') }}:</div>
                <div class="details-value">{{ record?.createTime }}</div>
              </div>
              <div class="details-row two-col">
                <div class="details-col">
                  <div class="details-label">{{ t('AFFILIATE.APPLIED.WITHDRAW_AMOUNT') }}:</div>
                  <div class="details-value">{{ record?.amount }}</div>
                </div>
                <div class="details-col details-col-2 status-position">
                  <div class="details-label">{{ t('AFFILIATE.APPLIED.STATUS') }}:</div>
                  <div
                    class="details-value status-value"
                    :class="{
                      'status-success': record?.state === COMMISSION_WITHDRAW_STATE.SUCCESS,
                      'status-fail': record?.state === COMMISSION_WITHDRAW_STATE.FAIL,
                      'status-paying': record?.state === COMMISSION_WITHDRAW_STATE.PAYING,
                      'status-review': record?.state === COMMISSION_WITHDRAW_STATE.UNDER_REVIEW
                    }"
                  >
                    {{ getCommissionWithdrawStateText(record?.state) }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 使用公共DatePicker组件替换原生van-popup -->
    <!-- 开始日期选择器 -->
    <date-picker
      v-model="showStartPicker"
      :min-date="minDate"
      :max-date="maxDate"
      :title="t('AFFILIATE.APPLIED.START_DATE')"
      @confirm="onStartDateConfirm"
      @cancel="showStartPicker = false"
    />

    <!-- 结束日期选择器 -->
    <date-picker
      v-model="showEndPicker"
      :min-date="minDate"
      :max-date="maxDate"
      :title="t('AFFILIATE.APPLIED.END_DATE')"
      @confirm="onEndDateConfirm"
      @cancel="showEndPicker = false"
    />

    <!-- KYC验证弹窗 -->
    <kyc-verification-dialog
      :visible="showKycDialog || showKycReviewDialog"
      :kyc-status="isKycUnderReview ? 1 : 0"
      @update:visible="
        val => {
          if (!val) {
            showKycDialog = false
            showKycReviewDialog = false
          }
        }
      "
      @go-to-kyc="goToKyc"
    />

    <!-- 提现成功弹窗 -->
    <common-dialog
      v-model="showWithdrawSuccessDialog"
      type="type1"
      :title="t('AFFILIATE.PROMOT.TITLE')"
      :description="t('AFFILIATE.PROMOT.WITHDRAW_SUCCESSFULLY')"
      :primary-button-text="t('AFFILIATE.PROMOT.GO_TO_MY_WALLET')"
      @primary-action="goToWallet"
      custom-class="kyc-dialog"
    />

    <!-- 二维码弹窗 -->
    <AffiliateQRCodeDialog
      :visible="showQRCodeDialog"
      @update:visible="showQRCodeDialog = $event"
      @close="showQRCodeDialog = false"
    />

    <!-- 海报弹窗 -->
    <AffiliatePosterDialog
      :visible="showPosterDialog"
      @update:visible="showPosterDialog = $event"
      @close="showPosterDialog = false"
    />

    <!-- 佣金等级说明弹窗 -->
    <affiliate-level-info-slide-dialog
      v-model="showLevelInfoDialog"
      @close="showLevelInfoDialog = false"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { showToast, Icon } from 'vant'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import {
  WITHDRAW_TYPE,
  COMMISSION_WITHDRAW_STATE,
  getCommissionWithdrawStateText,
  getCommissionTypeText
} from '@/constants/enums'
import { useCurrentUserInfoStore } from '@/stores/get-current-user-info'
import { useCommissionLevelStore } from '@/stores/get-commission-level'
import { useCashableCommissionStore } from '@/stores/get-cashable-commission'
import { useCommissionLogStore } from '@/stores/get-commission-log'
import { useCommissionWithdrawLogStore } from '@/stores/get-commission-withdraw-log'
import { useIBBaseInfoStore } from '@/stores/ib-base-info'
import { withdrawApi } from '@/server/api/withdraw'
import CommonDialog from '@/components/common/CommonDialog.vue'
import AffiliateQRCodeDialog from './AffiliateQRCodeDialog.vue'
import AffiliatePosterDialog from './AffiliatePosterDialog.vue'
import AffiliateLevelInfoSlideDialog from './AffiliateLevelInfoSlideDialog.vue'
import DatePicker from '@/components/common/DatePicker.vue'
import KycVerificationDialog from '@/components/common/KycVerificationDialog.vue'
import { INFO_COMPLETE_PROGRESS } from '@/constants/enums'
// 导入图标
import BronzeIcon from '@/assets/images/affiliate/affiliate-icon-bronze@2x.png'
import SilverIcon from '@/assets/images/affiliate/affiliate-icon-silver@2x.png'
import GoldIcon from '@/assets/images/affiliate/affiliate-icon-gold@2x.png'
import PlatinumIcon from '@/assets/images/affiliate/affiliate-icon-platinum@2x.png'

const { t } = useI18n()
const router = useRouter()

// 添加页面加载状态
const pageLoading = ref(true)

// 初始化各个Store
const userStore = useCurrentUserInfoStore()
const commissionLevelStore = useCommissionLevelStore()
const cashableCommissionStore = useCashableCommissionStore()
const commissionLogStore = useCommissionLogStore()
const commissionWithdrawLogStore = useCommissionWithdrawLogStore()
const ibBaseInfoStore = useIBBaseInfoStore()

// 从Store中获取响应式状态
const { commissionLevel, loading: commissionLevelLoading } = storeToRefs(commissionLevelStore)
const { nextMonthLevel } = storeToRefs(commissionLevelStore)
const { cashableCommission, loading: cashableCommissionLoading } =
  storeToRefs(cashableCommissionStore)
const { commissionLogData, loading: commissionLogLoading } = storeToRefs(commissionLogStore)
const { commissionWithdrawLogData, loading: commissionWithdrawLogLoading } = storeToRefs(
  commissionWithdrawLogStore
)

// 弹窗控制
const showKycDialog = ref(false)
const showKycReviewDialog = ref(false)
const showWithdrawSuccessDialog = ref(false)
const showQRCodeDialog = ref(false)
const showPosterDialog = ref(false)

// 计算用户是否已认证
const isUserVerified = computed(() => {
  return userStore.userInfo?.infoCompleteProgress === INFO_COMPLETE_PROGRESS.COMPLETED
})

// 计算用户KYC是否正在审核中
const isKycUnderReview = computed(() => {
  return userStore.userInfo?.infoCompleteProgress === INFO_COMPLETE_PROGRESS.REVIEWING
})

// 计算属性：佣金等级样式类
const levelClass = computed(() => {
  const level = commissionLevel.value.toLowerCase()
  return level === 'bronze' || level === 'silver' || level === 'gold' || level === 'platinum'
    ? level
    : 'bronze'
})

// 计算属性：判断无数据状态
const noCommissionLogData = computed(() => {
  return (
    !commissionLogLoading.value && (!commissionLogData.value || !commissionLogData.value.salesNum)
  )
})

const noCommissionLogDetailsData = computed(() => {
  return (
    !commissionLogLoading.value &&
    (!commissionLogData.value?.records || commissionLogData.value.records.length === 0)
  )
})

const noCommissionWithdrawLogData = computed(() => {
  return (
    !commissionWithdrawLogLoading.value &&
    (!commissionWithdrawLogData.value?.records ||
      commissionWithdrawLogData.value.records.length === 0)
  )
})

// 分页参数
const currentPage = ref(1)
const pageSize = ref(10)

// 佣金记录查询参数
const queryParams = ref({
  email: '',
  startDate: '',
  endDate: '',
  page: currentPage.value,
  limit: pageSize.value
})

// 日期选择器相关
const showStartPicker = ref(false)
const showEndPicker = ref(false)
const startDate = ref('')
const endDate = ref('')
const accountInput = ref('')
const minDate = new Date(2020, 0, 1) // 设置最小日期为2020-01-01
const maxDate = new Date() // 设置最大日期为当前日期

// 状态变量添加
const withdrawLoading = ref(false)

// 添加邀请链接的ref，用于复制
const inviteLink = ref('')

// 搜索加载状态
const searchLoading = ref(false)

// 获取对应级别的图标
const getLevelIcon = computed(() => {
  const level = commissionLevel.value.toLowerCase()
  switch (level) {
    case 'bronze':
      return BronzeIcon
    case 'silver':
      return SilverIcon
    case 'gold':
      return GoldIcon
    case 'platinum':
      return PlatinumIcon
    default:
      return BronzeIcon
  }
})

// 格式化佣金等级名称为国际化显示
const formatCommissionLevelDisplay = computed(() => {
  if (!commissionLevel.value) return ''
  const level = commissionLevel.value.toUpperCase()
  return t(`AFFILIATE.COMMISSION_LEVEL.${level}`)
})

// 佣金等级说明弹窗控制
const showLevelInfoDialog = ref(false)

// 控制最多显示多少条记录
const maxDisplayRecords = ref(2)

// 从API加载所有数据
const loadAllData = async () => {
  try {
    pageLoading.value = true
    // 并行加载数据
    await Promise.all([
      fetchCommissionLevel(),
      fetchCashableCommission(),
      fetchCommissionLog(),
      fetchCommissionWithdrawLog()
    ])
  } catch (error) {
    console.error('Error loading affiliate data:', error)
    showToast({
      message: t('MESSAGES.ERROR.LOADING_FAILED'),
      position: 'middle'
    })
  } finally {
    pageLoading.value = false
  }
}

// 获取佣金等级
const fetchCommissionLevel = async () => {
  return commissionLevelStore.fetchCommissionLevel()
}

// 获取可提现佣金金额
const fetchCashableCommission = async () => {
  return cashableCommissionStore.fetchCashableCommission()
}

// 获取佣金记录
const fetchCommissionLog = async (params = queryParams.value) => {
  return commissionLogStore.fetchCommissionLog(params)
}

// 获取佣金提现记录
const fetchCommissionWithdrawLog = async () => {
  const params = {
    page: currentPage.value,
    limit: pageSize.value
  }
  return commissionWithdrawLogStore.fetchCommissionWithdrawLog(params)
}

// 处理开始日期确认 - 简化函数处理方式，因为DatePicker组件已经返回格式化好的日期
const onStartDateConfirm = formattedDate => {
  console.log('Start date selected:', formattedDate)
  startDate.value = formattedDate
  // 更新查询参数
  queryParams.value.startDate = formattedDate
}

// 处理结束日期确认
const onEndDateConfirm = formattedDate => {
  console.log('End date selected:', formattedDate)
  endDate.value = formattedDate
  // 更新查询参数
  queryParams.value.endDate = formattedDate
}

// 处理搜索
const handleSearch = async () => {
  searchLoading.value = true
  try {
    queryParams.value.email = accountInput.value
    queryParams.value.startDate = startDate.value
    queryParams.value.endDate = endDate.value
    await fetchCommissionLog()
  } catch (error) {
    console.error('Search error:', error)
    showToast({
      message: t('MESSAGES.ERROR.OPERATION_FAILED'),
      position: 'middle'
    })
  } finally {
    searchLoading.value = false
  }
}

// 处理提现到钱包
const handleWithdraw = async () => {
  // 先检查用户是否已获取用户信息，如果没有则先获取
  if (!userStore.userInfo) {
    await userStore.getUserInfo()
  }

  // 检查KYC状态
  if (!isUserVerified.value) {
    if (isKycUnderReview.value) {
      // KYC正在审核中
      showKycReviewDialog.value = true
    } else {
      // 未完成KYC
      showKycDialog.value = true
    }
    return
  }

  try {
    // 设置按钮加载状态
    withdrawLoading.value = true

    // 调用提现API
    await withdrawApi({
      type: WITHDRAW_TYPE.COMMISSION // 传递type=1(佣金提现)
    })

    // 提现成功，显示提现成功弹窗
    showWithdrawSuccessDialog.value = true

    // 重新获取可提现佣金金额
    await fetchCashableCommission()
  } catch (error) {
    console.error('Error withdrawing commission:', error)
    // 显示错误信息，如果有接口返回的错误信息则使用接口信息
    const errorMsg = error?.msg || t('MESSAGES.ERROR.OPERATION_FAILED')
    showToast({
      message: errorMsg,
      position: 'middle'
    })
  } finally {
    // 无论成功失败都重置按钮加载状态
    withdrawLoading.value = false
  }
}

// 跳转到KYC页面
const goToKyc = () => {
  router.push({ name: ROUTES.INFORMATION })
}

// 跳转到钱包页面（个人中心）
const goToWallet = () => {
  router.push({ name: ROUTES.ME_MAIN })
}

// 处理邀请
const handleInvite = async () => {
  try {
    // 确保已获取邀请码
    if (!ibBaseInfoStore.fullInviteLink) {
      await ibBaseInfoStore.fetchIBBaseInfo()
    }

    // 更新邀请链接
    inviteLink.value = ibBaseInfoStore.fullInviteLink || ''

    // 不需要手动显示提示，v-clipboard指令会处理
  } catch (error) {
    console.error('Failed to fetch invite code:', error)
    showToast({
      message: t('MESSAGES.ERROR.LOADING_FAILED'),
      position: 'middle'
    })
  }
}

// 添加handleToolOption方法
const handleToolOption = async type => {
  if (type === 'link') {
    try {
      // 获取推广员基本信息（包含邀请码）
      if (!ibBaseInfoStore.fullInviteLink) {
        await ibBaseInfoStore.fetchIBBaseInfo()
      }

      // 将邀请链接存入ref，方便v-clipboard指令使用
      inviteLink.value = ibBaseInfoStore.fullInviteLink || ''

      // v-clipboard指令会在点击时自动复制
      // 这里可以添加成功提示（可选，因为指令本身也会显示提示）
    } catch (error) {
      console.error('Failed to fetch IB base info:', error)
      showToast({
        message: t('MESSAGES.ERROR.LOADING_FAILED'),
        position: 'middle'
      })
    }
  } else if (type === 'qr') {
    // 处理二维码相关逻辑 - 显示二维码弹窗
    showQRCodeDialog.value = true
  } else if (type === 'poster') {
    // 处理海报相关逻辑 - 显示海报弹窗
    showPosterDialog.value = true
  }
}

// 清除开始日期
const clearStartDate = event => {
  event.stopPropagation()
  startDate.value = ''
  // 更新查询参数
  queryParams.value.startDate = ''
}

// 清除结束日期
const clearEndDate = event => {
  event.stopPropagation()
  endDate.value = ''
  // 更新查询参数
  queryParams.value.endDate = ''
}

// 添加跳转函数
const goToCommissionDetails = () => {
  router.push({ name: ROUTES.COMMISSION_DETAILS })
}

const goToWithdrawHistory = () => {
  router.push({ name: ROUTES.COMMISSION_WITHDRAW_HISTORY })
}

// 组件加载时获取数据
onMounted(async () => {
  // 设置loading状态
  pageLoading.value = true

  try {
    // 获取用户信息
    if (!userStore.userInfo) {
      await userStore.getUserInfo()
    }

    // 获取推广员基本信息（包含邀请码）
    await ibBaseInfoStore.fetchIBBaseInfo()

    // 加载所有数据
    await loadAllData()
  } catch (error) {
    console.error('Error initializing affiliate page:', error)
    showToast({
      message: t('MESSAGES.ERROR.LOADING_FAILED'),
      position: 'middle'
    })
  } finally {
    pageLoading.value = false
  }
})

const activeCommissionTab = ref('details')
</script>

<style lang="scss" scoped>
.affiliate-applied {
  padding: 16px;
  color: #fff;
  font-family: $font-family-sf-pro-display;

  *:not(.van-icon, .van-icon *) {
    font-family: $font-family-sf-pro-display;
  }

  .page-loading {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 300px;
  }

  .commission-card {
    min-height: 124px;
    padding: 20px 16px;
    border-radius: 10px;
    margin-bottom: 20px;
    overflow: hidden;
    box-shadow: 0 4px 10px rgb(0 0 0 / 20%);
    background: linear-gradient(140deg, $bg-dark-1 20%, $primary-color 88%);

    // &.bronze {
    //   background: linear-gradient(140deg, #924116 20%, #0b2237 88%);
    // }

    // &.silver {
    //   background: linear-gradient(140deg, #40466c 20%, #0b2237 88%);
    // }

    // &.gold {
    //   background: linear-gradient(140deg, #55531d 20%, #0b2237 88%);
    // }

    // &.platinum {
    //   background: linear-gradient(140deg, #6d7087 20%, #0b2237 88%);
    // }

    .loading-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 120px;
    }

    .commission-info {
      display: flex;

      .withdrawable-commission {
        position: relative;

        // display: flex;
        // flex-direction: column;
        // justify-content: space-between;
        flex: 3;

        &::after {
          position: absolute;
          top: 0;
          right: 16px;
          content: '';
          display: block;
          width: 1px;
          height: 50px;
          border-left: 1px dashed rgb(255 255 255 / 40%);
        }

        .label {
          width: 163px;
          color: #fff;
          margin-bottom: 16px;
          font-size: 14px;
          font-weight: 500;
          line-height: normal;
        }

        .amount {
          // color: #f15b44;
          color: $primary-color;
          font-family: $font-family-sf-ui-display;
          font-size: 18px;
          font-weight: bold;
          margin-bottom: 16px;
          line-height: 11px;
        }

        .withdraw-btn {
          min-width: 120px;
          height: 24px;
          padding: 0 12px;
          background: transparent;
          color: #fff;
          border-radius: 4px;
          border: 1px solid rgb(255 255 255 / 60%);
          overflow: hidden;
          white-space: nowrap;

          .withdraw-btn-text {
            margin: 0 4px;
            font-size: 11px;
            font-weight: 500;
            line-height: 24px;
          }

          .withdraw-btn-icon {
            color: #fff;
            font-size: 9px;
          }

          &:active {
            background: rgb(255 255 255 / 25%);
          }
        }
      }

      .commission-level {
        flex: 1.8;

        .level-detail-btn {
          display: flex;
          justify-content: center;
          align-items: center;
          min-width: 68px;
          height: 24px;
          background: transparent;
          color: #fff;
          border-radius: 4px;
          border: 1px solid rgb(255 255 255 / 60%);
          overflow: hidden;
          white-space: nowrap;

          .level-detail-btn-text {
            margin: 0 4px;
            font-size: 11px;
            font-weight: 500;
            line-height: 24px;
          }

          .level-detail-btn-icon {
            color: #fff;
            font-size: 9px;
          }

          &:active {
            background: rgb(255 255 255 / 25%);
          }
        }

        .label {
          display: flex;
          align-items: center;
          margin-bottom: 10px;
          color: #fff;
          font-size: 14px;
          font-weight: 500;
          line-height: normal;
          gap: 4px;

          .help-icon {
            color: rgb(255 255 255 / 60%);
            font-size: 14px;
            cursor: pointer;

            &:active {
              opacity: 0.7;
            }
          }
        }

        .level {
          display: flex;
          align-items: center;
          margin-bottom: 14px;

          &.bronze {
            .level-name {
              color: #f7cdb5;
            }
          }

          &.silver {
            .level-name {
              color: #c0c0c0;
            }
          }

          &.gold {
            .level-name {
              color: #ffd700;
            }
          }

          &.platinum {
            .level-name {
              color: #e5e4e2;
            }
          }

          .level-icon {
            width: 22px;
            height: 22px;
            margin-right: 8px;
            object-fit: contain;
          }

          .level-name {
            color: #fff;
            font-size: 16px;
            font-weight: bold;
          }
        }
      }
    }
  }

  .invite-tools-container {
    position: relative;
    display: flex;
    flex-direction: column;
    margin-bottom: 20px;
    width: 100%;
    min-height: 70px;
    border: 0.5px solid rgb(255 255 255 / 40%);

    // background: rgb(255 252 252 / 8%);
    background: $bg-dark-4;
    border-radius: 10px;

    .invite-btn {
      position: absolute;
      top: 0;
      transform: translateY(-50%);
      width: 74px;
      height: 24px;
      background: #53b54e;
      font-size: 16px;
      font-weight: 500;
      border-radius: 0 4px 4px 0;
      line-height: 24px;
    }

    .tools-options {
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 70px;
      padding: 33px 16px 20px;

      .option-wrapper {
        display: flex;
        justify-content: center;
        align-items: center;

        // flex: 1;
      }

      .divider {
        width: 1px;
        height: 22px;
        margin: 0 6px;
        border-left: 1px dashed rgb(255 255 255 / 40%);
      }

      .option {
        display: flex;
        justify-content: center;
        align-items: center;
        color: #fff;
        font-family: $font-family-sf-ui-display;
        font-size: 14px;
        font-weight: 500;
        text-align: center;
        cursor: pointer;
        line-height: normal;

        span {
          white-space: nowrap;
        }

        .option-icon {
          min-width: 11px;
          height: 18px;
          margin-left: 8px;
          background-size: contain;
          background-position: center;
          background-repeat: no-repeat;
          opacity: 0.6;
        }

        &:hover .option-icon {
          opacity: 1;
        }

        .link-icon {
          width: 11px;
          height: 12px;
          background-image: url('@/assets/images/affiliate/affiliate-icon-copy@2x.png');
        }

        .qr-icon {
          width: 12px;
          height: 9px;
          background-image: url('@/assets/images/affiliate/affiliate-icon-check@2x.png');
        }

        .poster-icon {
          width: 12px;
          height: 9px;
          background-image: url('@/assets/images/affiliate/affiliate-icon-check@2x.png');
        }
      }
    }
  }

  .filter-data-container {
    position: relative;

    // background: rgb(27 39 90 / 50%);
    // background: rgb(255 252 252 / 8%);
    background: $bg-dark-4;
    border-radius: 10px;
    overflow: hidden;
    margin-bottom: 20px;
    border: 0.5px solid rgb(255 255 255 / 20%);
  }

  .filter-section {
    display: flex;
    flex-direction: column;
    padding: 16px;
    background: transparent;
    border-bottom: 1px dashed rgb(255 255 255 / 20%);

    .filter-inputs {
      margin-bottom: 16px;

      .filter-row {
        margin-bottom: 12px;
        display: flex;
        align-items: center;

        &:last-child {
          margin-bottom: 0;
        }

        .filter-label {
          width: 53px;
          margin-right: 5px;
          color: #fff;
          font-family: $font-family-sf-ui-display;
          font-size: 14px;
          font-weight: 500;
          line-height: normal;
        }

        .date-range {
          display: flex;
          align-items: center;
          flex: 1;
          gap: 10px;

          .custom-field {
            position: relative;
            flex: 1;

            .date-input {
              flex: 1;
              height: 24px;
              padding: 0 8px !important;

              // background: #1a2634;
              background: $bg-dark-3;
              color: #fff;
              font-size: 14px;
              overflow: hidden;
              border-radius: 6px;

              :deep(.van-field__control) {
                height: 24px;
                color: #fff;
                font-size: 14px;
                text-align: left;
              }
            }

            .clear-icon {
              position: absolute;
              top: 0;
              right: 5px;
              z-index: 2;
              display: flex;
              align-items: center;
              height: 24px;
              color: rgb(255 255 255 / 60%);
              font-size: 16px;
              cursor: pointer;
            }
          }

          .separator {
            color: #fff;
            font-size: 14px;
          }
        }

        .filter-input {
          flex: 1;
          padding: 0 12px !important;

          // background: #1a2634;
          background: $bg-dark-3;
          border-radius: 6px;
          overflow: hidden;

          :deep(.van-field__control) {
            height: 24px;
            color: #fff;
            font-size: 14px;
          }

          :deep(.van-field__right-icon) {
            color: rgb(255 255 255 / 60%);
          }
        }
      }
    }

    .search-btn {
      width: 100%;
      height: 36px;

      // background: linear-gradient(180deg, $primary-color 0%, #fcaf3a 100%);
      background: $primary-color;
      font-size: 14px;
      font-weight: 500;
      border: none;
      border-radius: 6px;
    }
  }

  .data-display {
    padding: 16px;

    .data-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-top: 5px;

      .data-col {
        display: flex;
        align-items: center;
        flex: 1;
        flex-wrap: wrap;
        gap: 8px;

        .data-label {
          color: #fff;
          font-family: $font-family-sf-ui-display;
          font-size: 14px;
          font-weight: 500;
          line-height: normal;
        }

        .data-value {
          font-family: $font-family-sf-ui-display;
          font-size: 13px;
          font-weight: bold;
          line-height: normal;

          &.sales-quantity {
            // color: #ff5e37;
            color: $primary-color;
          }

          &.sales-amount {
            // color: #ff5e37;
            color: $primary-color;
          }

          &.invited-users {
            color: $primary-color;
          }
        }
      }
    }
  }

  .commission-data {
    padding: 16px;

    // background: rgb(255 255 255 / 5%);
    background: $bg-dark-4;
    border-radius: 10px;
    margin-bottom: 20px;

    .data-row {
      display: flex;
      flex-wrap: wrap;

      .data-label {
        flex: 1;
        font-size: 14px;
        opacity: 0.8;
        min-width: 100px;
      }

      .data-value {
        flex: 1;
        font-size: 16px;
        font-weight: bold;
        min-width: 50px;
      }
    }
  }

  .commission-section {
    margin-bottom: 20px;

    .commission-tabs {
      display: flex;
      justify-content: space-around;
      align-items: center;
      margin-bottom: 16px;
      text-align: center;

      .tab-item {
        position: relative;
        padding: 10px 0;
        margin-right: 10px;
        color: rgb(255 255 255 / 60%);

        // color: #6f9191;
        font-family: $font-family-sf-ui-display;
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        line-height: normal;

        &.active {
          // color: #f15b44;
          color: $primary-color;

          &::after {
            position: absolute;
            bottom: -1px;
            left: 50%;
            width: 18px;
            height: 3px;

            // background: #f15c43;
            background: $primary-color;
            content: '';
            transform: translateX(-50%);
            border-radius: 1px;
          }
        }

        &:last-child {
          margin-right: 0;
        }
      }
    }

    .section-header {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      margin-bottom: 8px;
      padding: 0 4px;

      .title {
        color: #fff;
        font-family: $font-family-sf-ui-display;
        font-size: 14px;
        font-weight: bold;
        font-weight: 500;
        line-height: normal;
      }

      .view-more {
        // color: #e25828;
        color: $primary-color;
        font-size: 14px;
        font-weight: normal;
        line-height: normal;
        cursor: pointer;
      }
    }
  }

  .commission-details {
    position: relative;
    background: transparent;
    border-radius: 10px;

    &::before {
      display: none;
    }

    .commission-list {
      .commission-item {
        position: relative;
        padding: 16px;
        background: rgb(255 252 252 / 8%);
        margin-bottom: 16px;
        border-radius: 10px;

        &:last-child {
          margin-bottom: 0;
        }

        &::before {
          position: absolute;
          inset: 0;
          content: '';
          border: 0.5px solid rgb(255 255 255 / 40%);
          border-radius: 10px;
          pointer-events: none;
        }
      }
    }

    .details-row {
      display: flex;
      margin-bottom: 16px;

      &:last-child {
        margin-bottom: 0;
      }

      &.two-col {
        display: flex;
        justify-content: space-between;
        gap: 12px;

        .details-col {
          display: flex;
          flex: 3.5;
          flex-wrap: wrap;
        }

        .details-col-2 {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          flex: 2;

          &.status-position {
            flex: 3.5;
            align-self: flex-end;
          }
        }

        .status-value {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 2px 8px;
          border: 1px solid #53b54e;
          background: rgb(83 181 78 / 20%);
          border-radius: 4px;
          font-family: $font-family-sf-ui-display;
          font-size: 11px;
          font-weight: 500;
          line-height: normal;

          &.status-success {
            color: #4caf50;
          }

          &.status-fail {
            color: #f44336;
          }

          &.status-paying {
            color: #ff9800;
          }

          &.status-review {
            color: #2196f3;
          }
        }
      }

      .details-label {
        color: #fff;
        font-family: $font-family-sf-ui-display;
        font-size: 13px;
        font-weight: 500;
        font-weight: normal;
        line-height: normal;
        margin-right: 5px;
        white-space: nowrap;
      }

      .details-value {
        color: #fff;
        font-family: $font-family-sf-ui-display;
        font-size: 13px;
        font-weight: 500;
        line-height: normal;
        word-break: break-all;
      }
    }
  }

  .no-data {
    padding: 16px;
    color: rgb(255 255 255 / 60%);
    font-size: 14px;
    text-align: center;
  }

  .loading-container {
    display: flex;
    justify-content: center;
    padding: 20px 0;
  }

  .error-message {
    margin: 10px 0;
    padding: 10px;
    background: rgb(255 79 79 / 10%);
    color: #ff4f4f;
    font-size: 14px;
    text-align: center;
    border: 1px solid rgb(255 79 79 / 30%);
    border-radius: 8px;
  }

  .next-level-hint {
    margin-top: 12px;
    padding: 8px 12px;
    background: rgb(255 255 255 / 10%);
    border-radius: 6px;
    color: #fff;
    font-size: 13px;
    text-align: center;
    line-height: 1.5;
  }
}
</style>
