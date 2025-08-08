<template>
  <div class="table-container" v-el-loading="{ show: loading, background: 'rgba(0, 0, 0, 0.7)' }">
    <div class="search-container">
      <el-date-picker
        v-model="searchDate"
        type="daterange"
        range-separator="To"
        start-placeholder="Start date"
        end-placeholder="End date"
        value-format="YYYY-MM-DD"
      />
      <el-button type="primary" style="margin-left: 10px" @click="handleSearch">{{
        t('PC.PROP_TRADER.FUND.TRANSACTION.SEARCH')
      }}</el-button>
    </div>
    <el-table :data="tableData" style="width: 100%">
      <template #empty>
        <el-empty :description="t('COMMON.NO_DATA')" />
      </template>
      <el-table-column
        prop="createTime"
        :label="t('PC.PROP_TRADER.FUND.TRANSACTION.createTime')"
        min-width="160"
      />
      <el-table-column
        prop="withdrawAccountNo"
        :label="t('PC.PROP_TRADER.FUND.TRANSACTION.Account')"
        min-width="160"
      />
      <el-table-column
        prop="usdtAmount"
        :label="t('PC.PROP_TRADER.FUND.TRANSACTION.realCurrencyAmount')"
        min-width="160"
      >
        <template #default="scope">
          <div>{{ scope.row.usdtAmount }}(USD)</div>
        </template>
      </el-table-column>
      <el-table-column
        :label="t('PC.PROP_TRADER.FUND.TRANSACTION.status')"
        min-width="160"
        align="center"
      >
        <template #default="scope">
          <div :class="['status', scope.row.state]">
            {{ scope.row.stateStr }}
          </div>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页控件 -->
    <div class="pagination-container">
      <el-pagination
        v-model:current-page="currentPage"
        :page-size="pageSize"
        :total="totalItems"
        layout="prev, pager, next"
        @current-change="handlePageChange"
        background
      />
    </div>
  </div>
</template>

<script setup>
import { getWithdrawRecordApi } from '@/server/api/withdraw-record'
import { useI18n } from 'vue-i18n'
import dayjs from 'dayjs'

const { t } = useI18n()

const loading = ref(false)
const searchDate = ref([
  dayjs().subtract(7, 'day').format('YYYY-MM-DD'),
  dayjs().format('YYYY-MM-DD')
])
const tableData = ref([])
const currentPage = ref(1)
const pageSize = ref(15)
const totalItems = ref(0)

const init = async () => {
  loading.value = true
  const { data } = await getWithdrawRecordApi({
    page: currentPage.value,
    limit: pageSize.value,
    startDate: searchDate.value?.[0],
    endDate: searchDate.value?.[1]
  })
  tableData.value = data.data || []
  totalItems.value = data.dataCount || 0
  loading.value = false
}

init()

const handlePageChange = page => {
  currentPage.value = page
  init()
}
const handleSearch = () => {
  currentPage.value = 1
  init()
}
</script>

<style lang="scss" scoped>
.table-container {
  .search-container {
    margin-bottom: 10px;
  }

  .status {
    &.waiting {
      color: $primary-color;
    }

    &.success {
      color: $success-color;
    }

    &.fail {
      color: $error-color;
    }

    &.partial,
    &.reviewing {
      color: $warning-color;
    }
  }

  .pagination-container {
    margin-top: 10px;
    display: flex;
    justify-content: flex-end;
  }
}
</style>
