<template>
  <div class="pc-trader-challenge">
    <div class="card-header">
      <h3 class="title">{{ account?.typeStr }} {{ account?.currentLogin }}</h3>
    </div>
    <el-table class="challenge-table" :data="challengeData" :show-header="false" border>
      <el-table-column prop="label" />
      <el-table-column>
        <template #default="{ row }">
          <div v-if="row.key === 'platform'" class="value download-link" @click="handleDownload">
            {{ t('ACCOUNT_DETAIL.TRADER_CHALLENGE.VALUES.DOWNLOAD') }}
            <el-icon class="download-icon"><Download /></el-icon>
          </div>
          <div v-else class="value" :class="row.class || ''">
            {{ row.value }}
          </div>
        </template>
      </el-table-column>
    </el-table>
  </div>

  <!-- 登录凭证弹窗 -->
  <PCLoginCredentialsDialog
    v-model:visible="showCredentialsDialog"
    :account="account"
    @change-password="handlePasswordChanged"
    @close="showCredentialsDialog = false"
  />
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { useI18n } from 'vue-i18n'
import { Download } from '@element-plus/icons-vue'
import PCLoginCredentialsDialog from '@/pc/views/prop-trader/accounts-overview/components/PCLoginCredentialsDialog.vue'

const { t } = useI18n()

const props = defineProps({
  account: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['password-changed'])

// 添加计算属性来获取挑战类型文本
const getChallengeTypeText = computed(() => {
  const mapper = new Map([
    [0, t('ADD_CHALLENGE.CHALLENGE_TYPE.TWO_PHASE')],
    [1, t('ADD_CHALLENGE.CHALLENGE_TYPE.ONE_PHASE')],
    [3, t('ADD_CHALLENGE.CHALLENGE_TYPE.INSTANT')]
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
  }
])

const showCredentialsDialog = ref(false)

const handleDownload = () => {
  if (!props.account?.currentLogin) {
    ElMessage.error(t('ERRORS.ACCOUNT.FETCH_FAILED'))
    return
  }
  showCredentialsDialog.value = true
}

// 处理密码修改事件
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
      color: #303133;
      font-size: 18px;
      font-weight: 600;
    }
  }

  .challenge-table {
    border-radius: 0;
    overflow: hidden;
    flex: 1;
    background: #fff;
    box-shadow: 0 2px 12px 0 rgb(0 0 0 / 10%);

    :deep(.el-table__cell) {
      padding: 12px 16px;
    }

    // 设置第二列（值列）的背景色
    :deep(.el-table__body tr td:nth-child(2)),
    :deep(.el-table__header tr th:nth-child(2)) {
      background-color: #f9f9f9;
    }

    .value {
      color: #606266;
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
