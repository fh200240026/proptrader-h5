<template>
  <div>
    <!-- 佣金结构表格 -->
    <div class="commission-structure-wrapper">
      <el-table
        :data="commissionStructureData"
        class="commission-structure-table"
        header-cell-class-name="structure-header-cell"
        cell-class-name="structure-cell"
      >
        <el-table-column label="" min-width="200" align="left">
          <template #default="{ row }">
            <div class="row-label">
              {{ row.label }}
              <el-tooltip
                v-if="row.info"
                placement="right"
                effect="light"
                :popper-style="tooltipStyle"
                :offset="20"
              >
                <template #content>
                  <div style="max-width: 350px; line-height: 1.6" v-html="tooltipContent"></div>
                </template>
                <el-icon size="16" class="help-icon">
                  <QuestionFilled />
                </el-icon>
              </el-tooltip>
            </div>
          </template>
        </el-table-column>

        <el-table-column
          :label="t('AFFILIATE.COMMISSION_LEVEL.BRONZE')"
          min-width="150"
          align="left"
          class-name="bronze-col"
        >
          <template #header>
            <div class="level-header bronze">{{ t('AFFILIATE.COMMISSION_LEVEL.BRONZE') }}</div>
          </template>
          <template #default="{ row }">
            <div class="cell-value">{{ row.bronze }}</div>
          </template>
        </el-table-column>

        <el-table-column
          :label="t('AFFILIATE.COMMISSION_LEVEL.SILVER')"
          min-width="150"
          align="left"
          class-name="silver-col"
        >
          <template #header>
            <div class="level-header silver">{{ t('AFFILIATE.COMMISSION_LEVEL.SILVER') }}</div>
          </template>
          <template #default="{ row }">
            <div class="cell-value">{{ row.silver }}</div>
          </template>
        </el-table-column>

        <el-table-column
          :label="t('AFFILIATE.COMMISSION_LEVEL.GOLD')"
          min-width="150"
          align="left"
          class-name="gold-col"
        >
          <template #header>
            <div class="level-header gold">{{ t('AFFILIATE.COMMISSION_LEVEL.GOLD') }}</div>
          </template>
          <template #default="{ row }">
            <div class="cell-value">{{ row.gold }}</div>
          </template>
        </el-table-column>

        <el-table-column
          :label="t('AFFILIATE.COMMISSION_LEVEL.PLATINUM')"
          min-width="150"
          align="left"
          class-name="platinum-col"
        >
          <template #header>
            <div class="level-header platinum">{{ t('AFFILIATE.COMMISSION_LEVEL.PLATINUM') }}</div>
          </template>
          <template #default="{ row }">
            <div class="cell-value">{{ row.platinum }}</div>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { QuestionFilled } from '@element-plus/icons-vue'

const { t } = useI18n()

// 统一的tooltip样式
const tooltipStyle = computed(() => {
  return {
    color: '#333',
    fontSize: '14px',
    lineHeight: 1.5,
    backgroundColor: '#fff !important',
    wordBreak: 'break-word'
  }
})

const tooltipContent = computed(() => {
  const title = t('AFFILIATE.TEAM_BONUS_INFO.TITLE')
  const description = t('AFFILIATE.TEAM_BONUS_INFO.DESCRIPTION')
  return `<strong>${title}</strong><br/><br/>${description}`
})

// 佣金结构数据
const commissionStructureData = computed(() => [
  {
    label: t('AFFILIATE.UNAPPLIED.REQUIRED_REVENUE'),
    bronze: '$0',
    silver: '$5,000',
    gold: '$10,000',
    platinum: '$20,000'
  },
  {
    label: `${t('AFFILIATE.UNAPPLIED.COMMISSION')} (${t('AFFILIATE.UNAPPLIED.FIRST_PURCHASE')})`,
    bronze: '8%',
    silver: '10%',
    gold: '15%',
    platinum: '20%'
  },
  {
    label: `${t('AFFILIATE.UNAPPLIED.COMMISSION')} (${t('AFFILIATE.UNAPPLIED.SECOND_PURCHASE')})`,
    bronze: '4%',
    silver: '5%',
    gold: '7.5%',
    platinum: '10%'
  },
  {
    label: t('AFFILIATE.UNAPPLIED.TEAM_BONUS'),
    info: true,
    bronze: '10%',
    silver: '20%',
    gold: '30%',
    platinum: '50%'
  }
])

defineOptions({
  name: 'CommissionStructureTable'
})
</script>

<style lang="scss" scoped>
.commission-structure-wrapper {
  margin-bottom: 32px;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgb(0 0 0 / 6%);
}

// Element Plus表格样式重写
:deep(.commission-structure-table) {
  .el-table__header {
    height: 55px !important;
  }

  .structure-header-cell {
    height: 40px;
    padding: 0;
    background: #fff !important;
    border-bottom: 1px solid #e0e0e0;

    .cell {
      height: 100%;
      padding: 0 !important;
    }

    .level-header {
      display: flex;
      align-items: center;
      height: 100%;
      padding: 0 16px;
      color: #fff;
      font-weight: bold;

      &.bronze {
        background: #818181;
      }

      &.silver {
        background: linear-gradient(90deg, #06869c 10%, #034854 100%);
      }

      &.gold {
        background: linear-gradient(90deg, #eb8462 10%, #f56a00 100%);
      }

      &.platinum {
        background: linear-gradient(90deg, #cc3e0e 0%, #e35728 100%);
        border-top-right-radius: 8px;
      }
    }
  }

  .structure-cell {
    height: 55px;
    font-size: 14px;
    border-bottom: 1px solid #f5f5f5;

    .row-label {
      display: flex;
      align-items: center;
      color: #333;
      font-weight: 500;

      .help-icon {
        margin-left: 4px;
        color: #999;
        cursor: pointer;
      }
    }

    .cell-value {
      color: #333;
      font-weight: 800;
    }
  }
}
</style>
