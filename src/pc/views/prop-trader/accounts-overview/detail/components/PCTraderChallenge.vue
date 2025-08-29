<template>
  <div class="pc-trader-challenge">
    <div class="card-header">
      <h3 class="title">{{ account?.typeStr }} {{ account?.currentLogin }}</h3>
    </div>
    <el-table class="challenge-table" :border="false" :data="challengeData" :show-header="false">
      <el-table-column prop="label" />
      <el-table-column>
        <template #default="{ row }">
          <div v-if="row.key === 'platform'" class="value download-link" @click="handleDownload">
            {{ t('ACCOUNT_DETAIL.TRADER_CHALLENGE.VALUES.DOWNLOAD') }}
            <el-icon class="download-icon"><Download /></el-icon>
          </div>
          <div
            v-else-if="row.key === 'termsOfUse'"
            class="value download-link"
            @click="handleGoTerms"
          >
            View
          </div>

          <div v-else class="value" :class="row.class || ''">
            {{ row.value }}
          </div>
        </template>
      </el-table-column>
    </el-table>
    <PdfPreviewDialog
      v-model:visible="showPdfDialog"
      :pdf-url="currentPdfUrl"
      :title="currentPdfTitle"
      :confirm-text="t('ADD_CHALLENGE.I_UNDERSTAND')"
      @close="showPdfDialog = false"
    />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { ElMessage } from 'element-plus'
import { useI18n } from 'vue-i18n'
import { Download } from '@element-plus/icons-vue'
import PdfPreviewDialog from '@/pc/components/common/PdfPreviewDialog.vue'

const { t } = useI18n()

const props = defineProps({
  account: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['password-changed', 'show-credentials'])

// 添加计算属性来获取挑战类型文本
const getChallengeTypeText = computed(() => {
  const mapper = new Map([
    [0, t('ADD_CHALLENGE.CHALLENGE_TYPE.TWO_PHASE')],
    [1, t('ADD_CHALLENGE.CHALLENGE_TYPE.ONE_PHASE')],
    [3, t('ADD_CHALLENGE.CHALLENGE_TYPE.INSTANT')],
    [4, t('HOME.ACCOUNTSIZE.CLIMBER')]
  ])
  return mapper.get(props.account?.challengeType)
})

const challengeData = computed(() => [
  {
    key: 'challengeType',
    label: t('ACCOUNT_DETAIL.TRADER_CHALLENGE.LABELS.CHALLENGE_TYPE'),
    value: getChallengeTypeText.value
  },
  {
    key: 'status',
    label: t('ACCOUNT_DETAIL.TRADER_CHALLENGE.LABELS.STATUS'),
    value: props.account?.status,
    class: {
      canceled: props.account?.status === t('ACCOUNT_DETAIL.TRADER_CHALLENGE.VALUES.CANCELED')
    }
  },
  {
    key: 'start',
    label: t('ACCOUNT_DETAIL.TRADER_CHALLENGE.LABELS.START'),
    value: props.account?.start
  },
  {
    key: 'accountSize',
    label: t('ACCOUNT_DETAIL.TRADER_CHALLENGE.LABELS.ACCOUNT_SIZE'),
    value: `$${props.account?.accountSize}`
  },
  {
    key: 'accountType',
    label: t('ACCOUNT_DETAIL.TRADER_CHALLENGE.LABELS.ACCOUNT_TYPE'),
    value: props.account?.accountType
  },
  {
    key: 'currentPhase',
    label: t('ACCOUNT_DETAIL.TRADER_CHALLENGE.LABELS.CURRENT_PHASE'),
    value: props.account?.stepStr
  },
  {
    key: 'platform',
    label: t('ACCOUNT_DETAIL.TRADER_CHALLENGE.LABELS.PLATFORM')
  },
  {
    key: 'lastUpdated',
    label: t('ACCOUNT_DETAIL.TRADER_CHALLENGE.LABELS.LAST_UPDATED'),
    value: props.account?.lastUpdateTime
  },
  {
    key: 'termsOfUse',
    label: 'Terms Of Use'
  }
])

const handleDownload = () => {
  if (!props.account?.currentLogin) {
    ElMessage.error(t('ERRORS.ACCOUNT.FETCH_FAILED'))
    return
  }
  // 通过事件通知父组件显示凭证弹窗，复用头部按钮的逻辑
  emit('show-credentials')
}

// 打开pdf
const showPdfDialog = ref(false)
const currentPdfUrl = ref('')
const currentPdfTitle = ref('')
const challengeTypePdfMap = {
  0: '/Vprop Trader 2-Step Account PTC (Updated 18082025).pdf',
  1: '/Vprop Trader 1-Step Account PTC (Updated 18082025).pdf',
  3: '/Vprop Trader Instant Account PTC (Updated 14082025).pdf',
  4: '/Vprop Trader Climber Account PTC (Updated 14082025).pdf'
}
const handleGoTerms = () => {
  const pdfFileName =
    challengeTypePdfMap[props.account?.challengeType] ||
    '/VProp Trader Terms and Conditions (Updated 21072025).pdf'
  currentPdfUrl.value = pdfFileName
  currentPdfTitle.value = t('HOME.TERMS.TERMS_OF_USE')
  showPdfDialog.value = true
}

// 处理密码修改事件 - 保持向上传递
const handlePasswordChanged = type => {
  emit('password-changed', type)
}
</script>

<style lang="scss" scoped>
.pc-trader-challenge {
  display: flex;
  flex-direction: column;
  flex: 1;
  width: 100%;

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;

    .title {
      margin: 0;
      color: #fff;
      font-size: 18px;
      font-weight: 600;
    }
  }

  .challenge-table {
    border-radius: 0;
    overflow: hidden;
    flex: 1;

    :deep(.el-table__cell) {
      padding: 12px 16px;
    }

    // 设置第二列（值列）的背景色
    :deep(.el-table__body tr td:nth-child(2)),
    :deep(.el-table__header tr th:nth-child(2)) {
      background-color: $bg-dark-14;
    }

    .value {
      color: #fff;
      font-size: 14px;
      font-weight: 500;
      text-align: right;

      &.canceled {
        color: #f56c6c;
      }

      &.download-link {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        color: #409eff;
        cursor: pointer;
        text-decoration: underline;

        .download-icon {
          margin-left: 6px;
          font-size: 14px;
        }

        &:hover {
          opacity: 0.8;
        }
      }
    }
  }
}
</style>
