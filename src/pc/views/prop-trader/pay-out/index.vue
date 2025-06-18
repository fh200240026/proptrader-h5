<template>
  <div class="prop-trader-pay-out">
    <!-- 子路由视图 -->
    <router-view v-slot="{ Component }">
      <component :is="Component" v-if="Component" />
    </router-view>

    <!-- 主页面内容 -->
    <div class="pay-out-container" v-if="$route.name === ROUTES.PC.PROP_TRADER_PAY_OUT">
      <!-- 页面标题和描述 -->
      <div class="page-header">
        <h1 class="page-title">Welcome to the payout section.</h1>
        <div class="page-description">
          <h2 class="sub-title">Ready to request your payout?</h2>
          <p class="description-text">
            Please click on the request payout button then proceed to fill out the required
            information, our team will reach out to you for further advancements.
          </p>
          <el-button
            type="primary"
            size="large"
            class="request-payout-btn"
            @click="handleRequestPayout"
          >
            <el-icon><Key /></el-icon>
            Request Payout
          </el-button>
        </div>
      </div>

      <!-- 提现记录表格 -->
      <div class="pay-out-table-wrapper">
        <el-table
          :data="details"
          v-el-loading="loading"
          class="pay-out-table"
          header-cell-class-name="table-header-cell"
          cell-class-name="table-cell"
        >
          <!-- Login 列 -->
          <el-table-column label="Login" min-width="150" align="left">
            <template #default="{ row }">
              <div class="login-cell">{{ row.login }}</div>
            </template>
          </el-table-column>

          <!-- Type 列 -->
          <el-table-column label="Type" min-width="150" align="left">
            <template #default="{ row }">
              <div class="type-cell">{{ row.typeStr || 'Payout' }}</div>
            </template>
          </el-table-column>

          <!-- Amount 列 -->
          <el-table-column label="Amount" min-width="150" align="right">
            <template #default="{ row }">
              <div class="amount-cell">{{ row.amount }}</div>
            </template>
          </el-table-column>

          <!-- State 列 -->
          <el-table-column label="State" min-width="200" align="center">
            <template #default="{ row }">
              <div class="state-cell">
                <div class="status" :class="`status-${row.state}`">
                  {{ row.stateStr }}
                </div>
              </div>
            </template>
          </el-table-column>

          <!-- Create Time 列 -->
          <el-table-column label="Create Time" min-width="250" align="right">
            <template #default="{ row }">
              <div class="create-time-cell">{{ row.createTime }}</div>
            </template>
          </el-table-column>
        </el-table>

        <!-- 分页 -->
        <div class="pagination-wrapper" v-if="details.length > 0">
          <el-pagination
            v-model:current-page="currentPage"
            :page-size="pageSize"
            :total="dataCount"
            layout="total, prev, pager, next"
            @current-change="handlePageChange"
            :disabled="loading"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { useRouter, useRoute } from 'vue-router'
import { Key } from '@element-plus/icons-vue'
import { useWithdrawLogStore } from '@/stores/withdraw-log'
import { ROUTES } from '@/constants/routes'

const router = useRouter()
const route = useRoute()
const { t } = useI18n()
const withdrawLogStore = useWithdrawLogStore()
const { loading: withdrawLogLoading } = storeToRefs(withdrawLogStore)

// 分页参数
const currentPage = ref(1)
const pageSize = ref(10) // PC端显示更多数据
const loading = computed(() => withdrawLogLoading.value)

// 本地维护列表数据
const details = ref([])
const dataCount = ref(0)

// 监听路由查询参数变化，检测是否需要刷新
watch(
  () => route.query.refresh,
  newRefresh => {
    if (newRefresh && route.name === ROUTES.PC.PROP_TRADER_PAY_OUT) {
      // 重置到第一页并刷新数据
      currentPage.value = 1
      fetchDetails(1)
      // 清除查询参数
      router.replace({ name: ROUTES.PC.PROP_TRADER_PAY_OUT })
    }
  }
)

// 跳转到请求提现页面
const handleRequestPayout = () => {
  router.push({ name: ROUTES.PC.REQUEST_PAYOUT })
}

// 获取提现记录
const fetchDetails = async (page = 1) => {
  try {
    const result = await withdrawLogStore.fetchWithdrawLog({
      page,
      limit: pageSize.value
    })

    // 更新数据
    details.value = result.data
    dataCount.value = result.dataCount
  } catch (error) {
    console.error('Failed to fetch pay-out details:', error)
  }
}

// 分页变化
const handlePageChange = page => {
  currentPage.value = page
  fetchDetails(page)
}

onMounted(() => {
  fetchDetails()
})

defineOptions({
  name: 'PropTraderPayOut'
})
</script>

<style lang="scss" scoped>
.prop-trader-pay-out {
  min-height: 100vh;
  background: #f8f9fa;

  .pay-out-container {
    margin: 0 auto;
    padding: 32px 24px;
  }

  .page-header {
    margin-bottom: 32px;

    .page-title {
      margin: 0 0 24px;
      color: #1a1a1a;
      font-size: 32px;
      font-weight: 600;
    }

    .page-description {
      padding: 24px;
      background: #fff;
      border-radius: 8px;

      .sub-title {
        margin: 0 0 12px;
        color: #1a1a1a;
        font-size: 18px;
        font-weight: 600;
      }

      .description-text {
        max-width: 50%;
        margin: 0 0 20px;
        color: #666;
        font-size: 14px;
        line-height: 1.6;
      }

      .request-payout-btn {
        height: 40px;
        padding: 0 24px;
        font-size: 14px;
        font-weight: 600;
        border-radius: 6px;

        .el-icon {
          margin-right: 8px;
        }
      }
    }
  }

  .pay-out-table-wrapper {
    background: #fff;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgb(0 0 0 / 6%);
  }

  .pagination-wrapper {
    display: flex;
    justify-content: center;
    padding: 24px;
    border-top: 1px solid #f0f0f0;
  }
}

:deep(.pay-out-table) {
  .table-header-cell {
    height: 56px;
    padding: 16px;
    background: #fafafa !important;
    color: #333 !important;
    font-size: 14px;
    font-weight: 600;
    border-bottom: 1px solid #e0e0e0;
  }

  .table-cell {
    height: 80px;
    padding: 16px;
    font-size: 14px;
    border-bottom: 1px solid #f5f5f5;
  }

  .el-table__row {
    &:hover {
      background-color: #f8f9fa !important;
    }
  }

  .login-cell {
    color: #333;
    font-size: 14px;
    font-weight: 600;
  }

  .type-cell {
    color: #333;
    font-size: 14px;
    font-weight: 500;
  }

  .amount-cell {
    color: #333;
    font-size: 14px;
    font-weight: 600;
  }

  .state-cell {
    display: flex;
    justify-content: center;
    align-items: center;

    .status {
      padding: 4px 12px;
      font-size: 12px;
      font-weight: 500;
      border-radius: 4px;
      text-align: center;
      min-width: 80px;

      &.status-3 {
        background: rgb(255 193 7 / 10%);
        color: #ffc107;
        border: 1px solid rgb(255 193 7 / 30%);
      }

      &.status-2 {
        background: rgb(227 87 40 / 10%);
        color: $primary-color-pc;
        border: 1px solid rgb(227 87 40 / 30%);
      }

      &.status-1 {
        background: rgb(40 167 69 / 10%);
        color: #28a745;
        border: 1px solid rgb(40 167 69 / 30%);
      }

      &.status-0 {
        background: rgb(220 53 69 / 10%);
        color: #dc3545;
        border: 1px solid rgb(220 53 69 / 30%);
      }
    }
  }

  .create-time-cell {
    color: #333;
    font-size: 14px;
  }
}
</style>
