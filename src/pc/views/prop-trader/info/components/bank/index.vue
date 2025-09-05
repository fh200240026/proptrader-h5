<template>
  <el-card
    v-el-loading="{
      show: bankLoading,
      background: 'rgba(0, 0, 0, 0.7)'
    }"
    class="dark-card"
  >
    <div style="padding: 12px 0">
      <el-button type="primary" @click="handleAdd"
        ><el-icon><CirclePlus /></el-icon>{{ $t('ME.BANK.ADD_BANK.TITLE') }}</el-button
      >
    </div>
    <el-table :data="list">
      <template #empty>
        <el-empty :description="t('COMMON.NO_DATA')" />
      </template>
      <el-table-column
        prop="typeStr"
        :label="t('ME.BANK.ACCOUNT_TYPE')"
        min-width="120"
      ></el-table-column>
      <el-table-column
        prop="bankName"
        :label="t('ME.BANK.BANK_NAME')"
        min-width="100"
        align="center"
      >
        <template #default="scope">
          <span v-if="scope.row.currency === 12 || scope.row.currency === 14">-</span>
          <span v-else>{{ scope.row.bankName }}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="accountNo"
        :label="t('ME.BANK.ACCOUNT_NUMBER')"
        min-width="100"
        align="center"
      >
        <template #default="scope">
          <span v-if="scope.row.currency === 12 || scope.row.currency === 14">{{
            scope.row.accountNo || 'Mobile'
          }}</span>
          <span v-else>{{ scope.row.accountNo }}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="accountName"
        :label="t('ME.BANK.ACCOUNT_NAME')"
        min-width="100"
        align="center"
      >
        <template #default="scope">
          <span v-if="scope.row.currency === 12 || scope.row.currency === 14">-</span>
          <span v-else>{{ scope.row.accountName }}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="usdtUrl"
        :label="t('ME.BANK.DIGITAL_CURRENCY_ADDRESS')"
        min-width="200"
        align="center"
      ></el-table-column>
      <!-- <el-table-column
        prop="accountType"
        :label="t('ME.BANK.ADD_BANK.BANK_ACCOUNT_TYPE.LABEL')"
        min-width="120"
        align="center"
      >
        <template #default="scope">
          <span v-if="scope.row.currency === 17 && scope.row.accountType">
            {{ getAccountTypeText(scope.row.accountType) }}
          </span>
          <span v-else>-</span>
        </template>
      </el-table-column> -->
      <el-table-column prop="state" :label="t('ME.BANK.STATUS')" min-width="100" align="center">
        <template #default="scope">
          <div>
            <el-switch
              :model-value="Number(scope?.row?.state) === BANK_STATE.ENABLED"
              @change="val => handleChangeState(val, scope.row)"
            ></el-switch>
            {{
              Number(scope?.row?.state) === BANK_STATE.ENABLED
                ? t('ME.BANK.STATUS_TEXT.ENABLED')
                : t('ME.BANK.STATUS_TEXT.DISABLE')
            }}
          </div>
        </template>
      </el-table-column>
    </el-table>
    <div class="footer">
      <el-pagination
        class="footer-pagination"
        layout="prev, pager, next"
        :total="pageData.total"
        :page-size="pageData.pageSize"
        v-model:current-page="pageData.current"
        @current-change="fetchCoupons"
      />
    </div>
    <FormDialog v-model:visible="open" @refresh="fetchList" />
  </el-card>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useBankAccountListStore } from '@/stores/bank-account-list'
import { t } from '@/plugins/i18n'
import { BANK_STATE } from '@/constants/enums'
import { ElMessage } from 'element-plus'
import { updateBankAccountApi } from '@/server/api/update-bank-account'
import { CirclePlus } from '@element-plus/icons-vue'
import FormDialog from './FormDialog.vue'

const bankAccountListStore = useBankAccountListStore()

const { loading: bankLoading } = storeToRefs(bankAccountListStore)
const pageData = ref({
  total: 0,
  current: 1,
  pageSize: 10
})
const list = ref([])
const fetchList = async () => {
  const result = await bankAccountListStore.fetchBankAccountList({
    page: pageData.value.current,
    limit: pageData.value.pageSize
  })

  // 更新数据条数
  pageData.value.total = result.dataCount

  // 处理数据合并
  list.value = result.data
}

const stateLoading = ref(false)
const handleChangeState = async (newState, bank) => {
  if (stateLoading.value) return
  stateLoading.value = true
  try {
    await updateBankAccountApi({
      id: bank.id,
      state: newState ? 1 : 0
    })
    await fetchList()
  } catch (error) {
    console.error('Failed to update bank state:', error)
    ElMessage.error(t('ME.BANK.MESSAGES.ERROR.UPDATE_STATE_FAILED'))
  } finally {
    stateLoading.value = false
  }
}

const open = ref(false)
const handleAdd = () => {
  open.value = true
}

// 获取银行账户类型文本
const getAccountTypeText = accountType => {
  const typeMap = {
    1: 'DebitCard',
    2: 'CLABE'
  }
  return typeMap[accountType] || ''
}

onMounted(() => {
  fetchList()
})
</script>

<style lang="scss" scoped>
.footer {
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;

  :deep(.footer-pagination) {
    > button {
      background-color: transparent;
    }
  }
}
</style>
