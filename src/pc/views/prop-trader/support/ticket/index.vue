<template>
  <div class="ticket-con">
    <el-card
      v-el-loading="{
        show: bankLoading,
        background: 'rgba(0, 0, 0, 0.7)'
      }"
      class="dark-card"
    >
      <div style="padding: 12px 0">
        <el-button type="primary" @click="handleAdd"
          ><el-icon><CirclePlus /></el-icon>{{ $t('PC.PROP_TRADER.TICKETS.ADD_TICKET') }}</el-button
        >
      </div>
      <el-table :data="list">
        <template #empty>
          <el-empty :description="t('COMMON.NO_DATA')" />
        </template>
        <el-table-column
          prop="requestNo"
          :label="t('PC.PROP_TRADER.TICKETS.requestNo')"
          min-width="120"
        ></el-table-column>
        <el-table-column
          prop="describe"
          :label="t('PC.PROP_TRADER.TICKETS.describe')"
          min-width="120"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          prop="replyContent"
          :label="t('PC.PROP_TRADER.TICKETS.replyContent')"
          min-width="120"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column prop="state" :label="t('PC.PROP_TRADER.TICKETS.state')" min-width="120">
          <template #default="scope">
            {{ scope.row.stateStr }}
          </template>
        </el-table-column>
        <el-table-column
          prop="createTime"
          :label="t('PC.PROP_TRADER.TICKETS.createTime')"
          min-width="120"
        ></el-table-column>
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
  </div>
</template>

<script setup>
import { t } from '@/plugins/i18n'
import { CirclePlus } from '@element-plus/icons-vue'
import { getTickets } from '@/server/api/support'
import FormDialog from './FormDialog.vue'

const pageData = ref({
  total: 0,
  current: 1,
  pageSize: 10
})
const list = ref([])
const fetchList = async () => {
  const result = await getTickets({
    page: pageData.value.current,
    limit: pageData.value.pageSize
  })

  // 更新数据条数
  pageData.value.total = result.dataCount

  // 处理数据合并
  list.value = result.data
}

const open = ref(false)
const handleAdd = () => {
  open.value = true
}

onMounted(() => {
  fetchList()
})
</script>

<style lang="scss" scoped>
.ticket-con {
  padding: 20px;
}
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
