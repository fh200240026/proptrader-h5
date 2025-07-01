<template>
  <div class="prop-trader-affiliate-applied">
    <!-- 页面标题 -->
    <div class="page-header">
      <h1 class="page-title">{{ t('AFFILIATE.UNAPPLIED.TITLE') }}</h1>
      <h2 class="page-subtitle">{{ t('AFFILIATE.UNAPPLIED.COMMISSION_STRUCTURE') }}</h2>
      <p class="page-description">
        {{ t('AFFILIATE.UNAPPLIED.EARN_UP_TO') }}
      </p>
    </div>

    <!-- 佣金结构表格 -->
    <commission-structure-table />

    <!-- 可提现佣金卡片 -->
    <div class="withdrawable-commission-section">
      <div class="commission-card">
        <div class="commission-info">
          <img :src="getLevelIcon" alt="commission" class="commission-icon" />
          <div class="commission-details">
            <div class="commission-label">{{ t('AFFILIATE.APPLIED.WITHDRAWABLE_COMMISSION') }}</div>
            <div class="commission-level-info">
              {{ t('AFFILIATE.APPLIED.COMMISSION_LEVEL') }} ({{ formatCommissionLevelDisplay }})
              <el-tooltip
                :content="t('AFFILIATE.APPLIED.COMMISSION_INFO_TOOLTIP')"
                placement="bottom"
                effect="light"
              >
                <el-icon size="16" class="help-icon">
                  <QuestionFilled />
                </el-icon>
              </el-tooltip>
            </div>
          </div>
        </div>
        <div class="commission-amount">${{ cashableCommission }}</div>
        <el-button
          type="primary"
          class="withdraw-btn"
          @click="handleWithdraw"
          :loading="withdrawLoading"
        >
          {{ t('AFFILIATE.APPLIED.WITHDRAW_TO_WALLET') }}
        </el-button>
      </div>
    </div>

    <!-- 邀请工具区域 -->
    <div class="invite-section">
      <div class="invite-container">
        <div class="invite-header">
          <h3 class="invite-title">{{ t('AFFILIATE.APPLIED.INVITE') }}</h3>
        </div>

        <div class="invite-actions">
          <!-- 工具选项 -->
          <div class="tools-options">
            <div class="tool-item" @click="handleToolOption('link')">
              <div class="tool-icon link-icon"></div>
              <span class="tool-text">{{ t('AFFILIATE.APPLIED.REFERRAL_LINKS') }}</span>
            </div>

            <div class="tool-item" @click="handleToolOption('qr')">
              <div class="tool-icon qr-icon"></div>
              <span class="tool-text">{{ t('AFFILIATE.APPLIED.QR_CODE') }}</span>
            </div>

            <div class="tool-item" @click="handleToolOption('poster')">
              <div class="tool-icon poster-icon"></div>
              <span class="tool-text">{{ t('AFFILIATE.APPLIED.POSTER') }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 筛选区域、统计信息、佣金明细表格 -->
    <div class="details-section">
      <!-- 筛选区域 -->
      <div class="filter-wrapper">
        <div class="filter-form">
          <div class="filter-inputs">
            <div class="filter-item">
              <label>{{ t('AFFILIATE.APPLIED.DATE') }}:</label>
              <el-date-picker
                v-model="dateRange"
                type="daterange"
                range-separator="-"
                :start-placeholder="t('AFFILIATE.APPLIED.START_DATE')"
                :end-placeholder="t('AFFILIATE.APPLIED.END_DATE')"
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
                class="date-picker-range"
              />
            </div>

            <div class="filter-item">
              <label>{{ t('AFFILIATE.APPLIED.ACCOUNT') }}:</label>
              <el-input
                v-model="accountInput"
                :placeholder="t('COMMON.PLACEHOLDER')"
                class="account-input"
                clearable
              />
            </div>
          </div>

          <div class="filter-actions">
            <el-button @click="clearFilters">{{ t('BUTTONS.CANCEL') }}</el-button>
            <el-button type="primary" @click="handleSearch" :loading="searchLoading">
              {{ t('BUTTONS.SUBMIT') }}
            </el-button>
          </div>
        </div>
      </div>

      <div
        class="commission-result-wrapper"
        v-el-loading="{
          show: commissionLogLoading,
          height: '100%'
        }"
      >
        <!-- 统计信息 -->
        <div class="sales-stats">
          <div class="stat-item">
            <span class="stat-label">{{ t('AFFILIATE.APPLIED.SALES_QUANTITY') }}</span>
            <span class="stat-value">{{ commissionLogData.salesNum || 0 }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">{{ t('AFFILIATE.APPLIED.SALES_AMOUNT') }}</span>
            <span class="stat-value">${{ commissionLogData.salesAmount || '0.00' }}</span>
          </div>
        </div>

        <!-- 佣金明细表格 -->
        <div class="commission-details-wrapper">
          <el-table
            :data="displayCommissionRecords"
            class="commission-details-table"
            header-cell-class-name="details-header-cell"
            cell-class-name="details-cell"
            :empty-text="t('COMMON.NO_DATA')"
          >
            <el-table-column :label="t('AFFILIATE.APPLIED.DATE')" min-width="160">
              <template #default="{ row }">
                {{ row?.createTime }}
              </template>
            </el-table-column>

            <el-table-column :label="t('AFFILIATE.APPLIED.ACCOUNT')" min-width="200">
              <template #default="{ row }">
                {{ row?.email }}
              </template>
            </el-table-column>

            <el-table-column :label="t('AFFILIATE.APPLIED.BILL_PRODUCT')" min-width="160">
              <template #default="{ row }">
                {{ row?.productBalance }}
              </template>
            </el-table-column>

            <el-table-column :label="t('AFFILIATE.APPLIED.BILL_AMOUNT')" min-width="160">
              <template #default="{ row }">
                {{ row?.billAmount }}
              </template>
            </el-table-column>

            <el-table-column :label="t('AFFILIATE.APPLIED.COMMISSION_RATE')" min-width="200">
              <template #default="{ row }"> {{ (row?.commissionRate ?? 0) * 100 }}% </template>
            </el-table-column>

            <el-table-column :label="t('AFFILIATE.APPLIED.COMMISSION')" min-width="160">
              <template #default="{ row }">
                {{ row?.commission }}
              </template>
            </el-table-column>

            <el-table-column :label="t('AFFILIATE.APPLIED.COMMISSION_TYPE')" min-width="200">
              <template #default="{ row }">
                {{ getCommissionTypeText(row?.type) }}
              </template>
            </el-table-column>
          </el-table>

          <!-- 分页 -->
          <div class="pagination-wrapper" v-if="totalCommissionRecords > 0">
            <span class="page-info">{{ commissionPagingInfo }}</span>
            <el-pagination
              v-model:current-page="currentPage"
              :page-size="pageSize"
              :total="totalCommissionRecords"
              layout="prev, pager, next"
              @current-change="handleCommissionPageChange"
              :disabled="commissionLogLoading"
              small
            />
          </div>
        </div>
      </div>
    </div>

    <!-- 佣金提现记录 -->
    <div class="commission-withdrawal-section">
      <h3 class="section-title">{{ t('AFFILIATE.APPLIED.COMMISSION_WITHDRAWAL_HISTORY') }}</h3>

      <div class="withdrawal-table-wrapper">
        <el-table
          :data="displayWithdrawRecords"
          v-el-loading="{
            show: commissionWithdrawLogLoading,
            height: '100%'
          }"
          class="withdrawal-table"
          header-cell-class-name="withdrawal-header-cell"
          cell-class-name="withdrawal-cell"
          :empty-text="t('COMMON.NO_DATA')"
        >
          <el-table-column :label="t('AFFILIATE.APPLIED.DATE')" min-width="160">
            <template #default="{ row }">
              {{ row?.createTime }}
            </template>
          </el-table-column>

          <el-table-column :label="t('AFFILIATE.APPLIED.WITHDRAW_AMOUNT')" min-width="160">
            <template #default="{ row }">
              {{ row?.amount }}
            </template>
          </el-table-column>

          <el-table-column :label="t('AFFILIATE.APPLIED.STATUS')" min-width="120">
            <template #default="{ row }">
              <el-tag :type="getStatusType(row?.state)" class="status-tag">
                {{ getCommissionWithdrawStateText(row?.state) }}
              </el-tag>
            </template>
          </el-table-column>
        </el-table>

        <!-- 分页 -->
        <div class="pagination-wrapper" v-if="totalWithdrawRecords > 0">
          <span class="page-info">{{ withdrawPagingInfo }}</span>
          <el-pagination
            v-model:current-page="withdrawCurrentPage"
            :page-size="withdrawPageSize"
            :total="totalWithdrawRecords"
            layout="prev, pager, next"
            @current-change="handleWithdrawPageChange"
            :disabled="commissionWithdrawLogLoading"
            small
          />
        </div>
      </div>
    </div>

    <!-- 保持原有的弹窗组件 -->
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

    <common-dialog
      v-model="showWithdrawSuccessDialog"
      type="type1"
      :title="t('AFFILIATE.PROMOT.TITLE')"
      :description="t('AFFILIATE.PROMOT.WITHDRAW_SUCCESSFULLY')"
      :primary-button-text="t('AFFILIATE.PROMOT.GO_TO_MY_WALLET')"
      @primary-action="goToWallet"
      custom-class="kyc-dialog"
    />

    <AffiliateQRCodeDialog
      :visible="showQRCodeDialog"
      @update:visible="showQRCodeDialog = $event"
      @close="showQRCodeDialog = false"
    />

    <AffiliatePosterDialog
      :visible="showPosterDialog"
      @update:visible="showPosterDialog = $event"
      @close="showPosterDialog = false"
    />

    <affiliate-level-info-slide-dialog
      v-model="showLevelInfoDialog"
      @close="showLevelInfoDialog = false"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { QuestionFilled, ChatDotRound } from '@element-plus/icons-vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import {
  WITHDRAW_TYPE,
  getCommissionTypeText,
  INFO_COMPLETE_PROGRESS,
  COMMISSION_WITHDRAW_STATE,
  getCommissionWithdrawStateText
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
import AffiliateLevelInfoSlideDialog from '@/views/affiliate/components/AffiliateLevelInfoSlideDialog.vue'
import KycVerificationDialog from '@/components/common/KycVerificationDialog.vue'
import CommissionStructureTable from './CommissionStructureTable.vue'

// 导入图标
import BronzeIcon from '@/assets/images/affiliate/affiliate-icon-bronze@2x.png'
import SilverIcon from '@/assets/images/affiliate/affiliate-icon-silver@2x.png'
import GoldIcon from '@/assets/images/affiliate/affiliate-icon-gold@2x.png'
import PlatinumIcon from '@/assets/images/affiliate/affiliate-icon-platinum@2x.png'

const { t } = useI18n()
const router = useRouter()

// 初始化各个Store
const userStore = useCurrentUserInfoStore()
const commissionLevelStore = useCommissionLevelStore()
const cashableCommissionStore = useCashableCommissionStore()
const commissionLogStore = useCommissionLogStore()
const commissionWithdrawLogStore = useCommissionWithdrawLogStore()
const ibBaseInfoStore = useIBBaseInfoStore()

// 从Store中获取响应式状态
const { commissionLevel } = storeToRefs(commissionLevelStore)
const { cashableCommission } = storeToRefs(cashableCommissionStore)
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
const showLevelInfoDialog = ref(false)

// 状态变量
const withdrawLoading = ref(false)
const searchLoading = ref(false)
const inviteLink = ref('')

// 查询参数
const dateRange = ref([])
const accountInput = ref('')
const currentPage = ref(1)
const pageSize = ref(10)
const withdrawCurrentPage = ref(1)
const withdrawPageSize = ref(10)

// 本地数据
const allCommissionRecords = ref([])
const allWithdrawRecords = ref([])

// 佣金结构数据
const commissionStructureData = ref([
  {
    label: 'Required Revenue',
    bronze: '$0',
    silver: '$5,000',
    gold: '$10,000',
    platinum: '$20,000'
  },
  {
    label: 'Commission (New Clients)',
    bronze: '8%',
    silver: '10%',
    gold: '15%',
    platinum: '20%'
  },
  {
    label: 'Commission (Existing Clients)',
    bronze: '4%',
    silver: '5%',
    gold: '7.5%',
    platinum: '10%'
  },
  {
    label: 'Team Bonus',
    info: true,
    bronze: '10%',
    silver: '20%',
    gold: '30%',
    platinum: '50%'
  }
])

// 计算属性
const isUserVerified = computed(() => {
  return userStore.userInfo?.infoCompleteProgress === INFO_COMPLETE_PROGRESS.COMPLETED
})

const isKycUnderReview = computed(() => {
  return userStore.userInfo?.infoCompleteProgress === INFO_COMPLETE_PROGRESS.REVIEWING
})

const levelClass = computed(() => {
  const level = commissionLevel.value.toLowerCase()
  return level === 'bronze' || level === 'silver' || level === 'gold' || level === 'platinum'
    ? level
    : 'bronze'
})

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

const formatCommissionLevelDisplay = computed(() => {
  if (!commissionLevel.value) return ''
  const level = commissionLevel.value.toUpperCase()
  return t(`AFFILIATE.COMMISSION_LEVEL.${level}`)
})

// 计算提现记录
const withdrawRecords = computed(() => {
  return commissionWithdrawLogData.value?.records || []
})

// 显示的佣金记录
const displayCommissionRecords = computed(() => {
  return allCommissionRecords.value
})

// 显示的提现记录
const displayWithdrawRecords = computed(() => {
  return allWithdrawRecords.value
})

// 计算总记录数
const totalCommissionRecords = computed(() => {
  return commissionLogData.value?.dataCount || 0
})

const totalWithdrawRecords = computed(() => {
  return commissionWithdrawLogData.value?.dataCount || 0
})

// 状态类型映射
const getStatusType = state => {
  switch (state) {
    case COMMISSION_WITHDRAW_STATE.SUCCESS:
      return 'success'
    case COMMISSION_WITHDRAW_STATE.FAIL:
      return 'danger'
    case COMMISSION_WITHDRAW_STATE.PAYING:
      return 'warning'
    case COMMISSION_WITHDRAW_STATE.UNDER_REVIEW:
      return 'info'
    default:
      return 'success'
  }
}

// 方法
const handleWithdraw = async () => {
  if (!userStore.userInfo) {
    await userStore.getUserInfo()
  }

  if (!isUserVerified.value) {
    if (isKycUnderReview.value) {
      showKycReviewDialog.value = true
    } else {
      showKycDialog.value = true
    }
    return
  }

  try {
    withdrawLoading.value = true
    await withdrawApi({
      type: WITHDRAW_TYPE.COMMISSION
    })
    showWithdrawSuccessDialog.value = true
    await cashableCommissionStore.fetchCashableCommission()
    // 重新获取提现记录
    await fetchCommissionWithdrawLog()
  } catch (error) {
    console.error('Error withdrawing commission:', error)
    const errorMsg = error?.msg || t('MESSAGES.ERROR.OPERATION_FAILED')
    ElMessage.error(errorMsg)
  } finally {
    withdrawLoading.value = false
  }
}

const handleSearch = async () => {
  searchLoading.value = true
  currentPage.value = 1
  allCommissionRecords.value = []

  try {
    const params = {
      email: accountInput.value,
      startDate: dateRange.value?.[0] || '',
      endDate: dateRange.value?.[1] || '',
      page: currentPage.value,
      limit: pageSize.value
    }
    await commissionLogStore.fetchCommissionLog(params)
    allCommissionRecords.value = commissionLogData.value?.records || []
  } catch (error) {
    console.error('Search error:', error)
    ElMessage.error(t('MESSAGES.ERROR.OPERATION_FAILED'))
  } finally {
    searchLoading.value = false
  }
}

const handleInvite = async () => {
  try {
    // 确保已获取邀请码
    if (!ibBaseInfoStore.fullInviteLink) {
      await ibBaseInfoStore.fetchIBBaseInfo()
    }

    // 更新邀请链接
    inviteLink.value = ibBaseInfoStore.fullInviteLink || ''

    // 复制到剪贴板
    await navigator.clipboard.writeText(inviteLink.value)
    ElMessage.success(t('COMMON.COPY_SUCCESS'))
  } catch (error) {
    console.error('Failed to fetch or copy invite code:', error)
    ElMessage.error(t('COMMON.COPY_FAILED'))
  }
}

const handleToolOption = async type => {
  if (type === 'link') {
    try {
      if (!ibBaseInfoStore.fullInviteLink) {
        await ibBaseInfoStore.fetchIBBaseInfo()
      }
      inviteLink.value = ibBaseInfoStore.fullInviteLink || ''
      // 复制到剪贴板
      await navigator.clipboard.writeText(inviteLink.value)
      ElMessage.success(t('COMMON.COPY_SUCCESS'))
    } catch (error) {
      console.error('Failed to copy invite link:', error)
      ElMessage.error(t('COMMON.COPY_FAILED'))
    }
  } else if (type === 'qr') {
    showQRCodeDialog.value = true
  } else if (type === 'poster') {
    showPosterDialog.value = true
  }
}

const goToKyc = () => {
  router.push({ name: ROUTES.INFORMATION })
}

const goToWallet = () => {
  router.push({ name: ROUTES.ME_MAIN })
}

const fetchCommissionLevel = async () => {
  return commissionLevelStore.fetchCommissionLevel()
}

const fetchCashableCommission = async () => {
  return cashableCommissionStore.fetchCashableCommission()
}

const fetchCommissionLog = async () => {
  const params = {
    email: accountInput.value,
    startDate: dateRange.value?.[0] || '',
    endDate: dateRange.value?.[1] || '',
    page: currentPage.value,
    limit: pageSize.value
  }
  await commissionLogStore.fetchCommissionLog(params)
  allCommissionRecords.value = commissionLogData.value?.records || []
}

const fetchCommissionWithdrawLog = async () => {
  const params = {
    page: withdrawCurrentPage.value,
    limit: withdrawPageSize.value
  }
  await commissionWithdrawLogStore.fetchCommissionWithdrawLog(params)
  allWithdrawRecords.value = commissionWithdrawLogData.value?.records || []
}

// 清空筛选条件
const clearFilters = () => {
  dateRange.value = []
  accountInput.value = ''
}

// 处理佣金记录分页
const handleCommissionPageChange = page => {
  currentPage.value = page
  fetchCommissionLog()
}

// 处理提现记录分页
const handleWithdrawPageChange = page => {
  withdrawCurrentPage.value = page
  fetchCommissionWithdrawLog()
}

const commissionPagingInfo = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value + 1
  const end = Math.min(currentPage.value * pageSize.value, totalCommissionRecords.value)
  return `${start}-${end} of ${totalCommissionRecords.value} items`
})

const withdrawPagingInfo = computed(() => {
  const start = (withdrawCurrentPage.value - 1) * withdrawPageSize.value + 1
  const end = Math.min(
    withdrawCurrentPage.value * withdrawPageSize.value,
    totalWithdrawRecords.value
  )
  return `${start}-${end} of ${totalWithdrawRecords.value} items`
})

onMounted(async () => {
  try {
    if (!userStore.userInfo) {
      await userStore.getUserInfo()
    }
    await ibBaseInfoStore.fetchIBBaseInfo()
    await Promise.all([
      fetchCommissionLevel(),
      fetchCashableCommission(),
      fetchCommissionLog(),
      fetchCommissionWithdrawLog()
    ])
  } catch (error) {
    console.error('Error initializing affiliate page:', error)
    ElMessage.error(t('MESSAGES.ERROR.LOADING_FAILED'))
  }
})

defineOptions({
  name: 'PropTraderAffiliateApplied'
})
</script>

<style lang="scss" scoped>
.prop-trader-affiliate-applied {
  min-height: 100vh;
  background: #f8f9fa;

  .page-header {
    text-align: center;
    margin-bottom: 32px;

    .page-title {
      margin: 0 0 8px;
      color: #1a1a1a;
      font-size: 32px;
      font-weight: 600;
    }

    .page-subtitle {
      margin: 0 0 8px;
      color: $primary-color;
      font-size: 24px;
      font-weight: 600;
    }

    .page-description {
      margin: 0;
      color: #666;
      font-size: 16px;
    }
  }

  .commission-structure-wrapper {
    margin-bottom: 32px;
    background: #fff;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgb(0 0 0 / 6%);
  }

  .withdrawable-commission-section {
    display: flex;
    gap: 16px;
    margin-bottom: 32px;

    .commission-card {
      display: flex;
      align-items: center;
      flex: 1;
      padding: 24px;
      background: #fff;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgb(0 0 0 / 6%);

      .commission-info {
        display: flex;
        align-items: center;
        flex: 1;

        .commission-icon {
          width: 40px;
          height: 48px;
          margin-right: 16px;
        }

        .commission-details {
          .commission-label {
            color: #333;
            font-size: 14px;
            font-weight: 500;
            margin-bottom: 4px;
          }

          .commission-level-info {
            display: flex;
            align-items: center;
            color: #666;
            font-size: 12px;

            .help-icon {
              margin-left: 4px;
              cursor: pointer;
              color: #999;
              font-size: 14px;
            }
          }
        }
      }

      .commission-amount {
        margin: 0 24px;
        color: $primary-color;
        font-size: 24px;
        font-weight: bold;
      }

      .withdraw-btn {
        background: $primary-color;
        border-color: $primary-color;

        &:hover {
          background: #d45124;
          border-color: #d45124;
        }
      }
    }

    .whatsapp-contact {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 60px;
      height: 60px;
      background: #25d366;
      border-radius: 8px;
      color: #fff;
      cursor: pointer;

      .el-icon {
        font-size: 24px;
      }
    }
  }

  .details-section {
    margin-bottom: 24px;
    padding: 24px;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgb(0 0 0 / 6%);

    .filter-wrapper {
      margin-bottom: 24px;
      padding: 24px 16px;
      border: 1px solid #f0f0f0;
      border-radius: 8px;

      .filter-form {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 16px;

        .filter-inputs {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 16px;
        }

        .filter-item {
          display: flex;
          align-items: center;
          gap: 8px;

          label {
            color: #333;
            font-size: 14px;
            font-weight: 500;
          }

          .date-picker-range {
            width: 240px;
          }

          .account-input {
            width: 200px;
          }
        }

        .filter-actions {
          display: flex;
        }
      }
    }

    .commission-result-wrapper {
      background: #fff;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgb(0 0 0 / 6%);
    }

    .sales-stats {
      display: flex;
      gap: 32px;
      margin-bottom: 24px;
      padding-left: 8px;

      .stat-item {
        display: flex;
        flex-direction: column;
        gap: 8px;

        .stat-label {
          color: #666;
          font-size: 14px;
        }

        .stat-value {
          color: $primary-color;
          font-size: 16px;
          font-weight: bold;
        }
      }
    }

    .commission-details-wrapper {
      .pagination-wrapper {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 16px 24px;
        border-top: 1px solid #f0f0f0;

        .page-info {
          color: #666;
          font-size: 14px;
        }
      }
    }
  }

  .commission-withdrawal-section {
    margin-top: 32px;

    .section-title {
      margin: 0 0 16px;
      color: #333;
      font-size: 20px;
      font-weight: 600;
    }

    .withdrawal-table-wrapper {
      background: #fff;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgb(0 0 0 / 6%);

      .pagination-wrapper {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 16px 24px;
        border-top: 1px solid #f0f0f0;

        .page-info {
          color: #666;
          font-size: 14px;
        }
      }
    }
  }

  .status-tag {
    border-radius: 4px;
  }

  .invite-section {
    margin-bottom: 32px;

    .invite-container {
      padding: 32px;
      background: #fff;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgb(0 0 0 / 6%);

      .invite-header {
        text-align: center;
        margin-bottom: 32px;

        .invite-title {
          margin: 0 0 8px;
          color: #333;
          font-size: 20px;
          font-weight: 600;
        }

        .invite-description {
          margin: 0;
          color: #666;
          font-size: 14px;
          line-height: 1.5;
        }
      }

      .invite-actions {
        .invite-btn-wrapper {
          text-align: center;
          margin-bottom: 32px;

          .invite-btn {
            min-width: 160px;
            height: 44px;
            background: $primary-color;
            border-color: $primary-color;
            font-size: 16px;
            font-weight: 600;

            &:hover {
              background: #d45124;
              border-color: #d45124;
            }
          }
        }

        .tools-options {
          display: flex;
          justify-content: center;
          gap: 24px;
          flex-wrap: wrap;

          @media (width <= 768px) {
            flex-direction: column;
            gap: 16px;
          }

          .tool-item {
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 10px 20px;

            // background: #fafafa;
            background: $primary-color;
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.3s ease;
            min-width: 140px;

            @media (width <= 768px) {
              flex-direction: row;
              justify-content: flex-start;
              text-align: left;
              min-width: auto;

              .tool-icon {
                margin-bottom: 0;
                margin-right: 12px;
              }
            }

            &:hover {
              opacity: 0.8;
            }

            .tool-icon {
              width: 22px;
              height: 22px;
              margin-bottom: 6px;
              background-size: contain;
              background-position: center;
              background-repeat: no-repeat;
              opacity: 0.7;
              transition: opacity 0.3s ease;
            }

            &:hover .tool-icon {
              opacity: 1;
            }

            .link-icon {
              background-image: url('@/assets/images/affiliate/affiliate-icon-copy@2x.png');
            }

            .qr-icon {
              background-image: url('@/assets/images/affiliate/affiliate-icon-check@2x.png');
            }

            .poster-icon {
              background-image: url('@/assets/images/affiliate/affiliate-icon-check@2x.png');
            }

            .tool-text {
              color: #fff;
              font-size: 14px;
              font-weight: 500;
              text-align: center;
              line-height: 1.4;
            }
          }
        }
      }
    }
  }
}

// Element Plus表格样式重写
:deep(.commission-details-table),
:deep(.withdrawal-table) {
  .details-header-cell,
  .withdrawal-header-cell {
    height: 56px;
    padding: 16px;
    background: #fafafa !important;
    color: #333 !important;
    font-size: 14px;
    font-weight: 600;
    border-bottom: 1px solid #e0e0e0;
  }

  .details-cell,
  .withdrawal-cell {
    height: 64px;
    padding: 16px;
    color: #333;
    font-size: 14px;
    border-bottom: 1px solid #f5f5f5;
  }

  .el-table__row {
    &:hover {
      background-color: #f8f9fa !important;
    }
  }
}
</style>
