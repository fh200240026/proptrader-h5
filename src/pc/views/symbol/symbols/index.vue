<template>
  <div class="symbol-module">
    <div class="title">{{ $t('SYMBOL.SYMBOLS.TITLE') }}</div>
    <div class="content">
      <div class="tab-con">
        <div
          v-for="item in tabCon"
          :key="item"
          :class="{ 'tab-item': true, 'is-actived': actived === item.key }"
          @click="actived = item.key"
        >
          <img class="img" src="@/assets/images/pc/symbol/forex.png" alt="" />
          <span>{{ $t('SYMBOL.SYMBOLS.FOREX') }}</span>
        </div>
      </div>
      <el-table class="table-con" :data="tableData" style="width: 100%">
        <el-table-column prop="forex" align="center">
          <template #header>
            <div class="table-th">
              <img class="img" src="@/assets/images/pc/symbol/forex.png" alt="" />
              <span>{{ $t('SYMBOL.SYMBOLS.FOREX') }}</span>
            </div>
          </template>
          <template #default="scope">
            {{ scope.row.date }}
          </template>
        </el-table-column>
        <el-table-column prop="indices" align="center">
          <template #header>
            <div class="table-th">
              <img class="img" src="@/assets/images/pc/symbol/indices.png" alt="" />
              <span>{{ $t('SYMBOL.SYMBOLS.INDICES') }}</span>
            </div>
          </template>
          <template #default="scope">
            {{ scope.row.date }}
          </template>
        </el-table-column>
        <el-table-column prop="crypto" align="center">
          <template #header>
            <div class="table-th">
              <img class="img" src="@/assets/images/pc/symbol/crypto.png" alt="" />
              <span>{{ $t('SYMBOL.SYMBOLS.CRYPTO') }}</span>
            </div>
          </template>
          <template #default="scope">
            {{ scope.row.date }}
          </template>
        </el-table-column>
        <el-table-column prop="commodities" align="center">
          <template #header>
            <div class="table-th">
              <img class="img" src="@/assets/images/pc/symbol/commodities.png" alt="" />
              <span>{{ $t('SYMBOL.SYMBOLS.COMMODITIES') }}</span>
            </div>
          </template>
          <template #default="scope">
            {{ scope.row.date }}
          </template>
        </el-table-column>
        <el-table-column prop="custom" align="center">
          <template #header>
            <div class="table-th">
              <img class="img" src="@/assets/images/pc/symbol/custom.png" alt="" />
              <span>{{ $t('SYMBOL.SYMBOLS.CUSTOM') }}</span>
            </div>
          </template>
          <template #default="scope">
            {{ scope.row.date }}
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import forexImg from '@/assets/images/pc/symbol/forex.png'
import indicesImg from '@/assets/images/pc/symbol/indices.png'
import cryptoImg from '@/assets/images/pc/symbol/crypto.png'
import commoditiesImg from '@/assets/images/pc/symbol/commodities.png'
import customImg from '@/assets/images/pc/symbol/custom.png'

const { t } = useI18n()
const actived = ref('forex')
const tabCon = ref([
  {
    key: 'forex',
    img: forexImg,
    label: t('SYMBOL.SYMBOLS.FOREX')
  },
  {
    key: 'indices',
    img: indicesImg,
    label: t('SYMBOL.SYMBOLS.INDICES')
  },
  {
    key: 'crypto',
    img: cryptoImg,
    label: t('SYMBOL.SYMBOLS.CRYPTO')
  },
  {
    key: 'commodities',
    img: commoditiesImg,
    label: t('SYMBOL.SYMBOLS.COMMODITIES')
  },
  {
    key: 'custom',
    img: customImg,
    label: t('SYMBOL.SYMBOLS.CUSTOM')
  }
])
const tableData = ref([
  {
    date: '2016-05-02',
    name: '王小虎',
    address: '上海市普陀区金沙江路 1518 弄'
  },
  {
    date: '2016-05-04',
    name: '王小虎',
    address: '上海市普陀区金沙江路 1517 弄'
  },
  {
    date: '2016-05-01',
    name: '王小虎',
    address: '上海市普陀区金沙江路 1519 弄'
  },
  {
    date: '2016-05-03',
    name: '王小虎',
    address: '上海市普陀区金沙江路 1516 弄'
  }
])
</script>

<style lang="scss" scoped>
.symbol-module {
  padding-top: 120px;
  .title {
    text-align: center;
    font-size: 40px;
    font-weight: bold;
    line-height: 72px;
    margin-bottom: 32px;
  }
  .content {
    padding: 0 229px 120px;
  }

  .tab-con {
    display: flex;
    border-top-left-radius: 16px;
    border-top-right-radius: 16px;
    overflow: hidden;
    .tab-item {
      flex: 1;
      height: 80px;
      background: #064854;
      color: #fff;
      font-size: 18px;
      font-weight: 500;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      .img {
        width: 24px;
        margin-right: 16px;
      }
      &.is-actived {
        background: $primary-color;
        color: #fff;
      }
    }
  }

  :deep(.table-con) {
    border-radius: 16px;
    border-top-left-radius: 0;
    border-top-right-radius: 0;
    .el-table__header {
      th {
        height: 80px;
        color: $primary-color;
        font-size: 16px;
        font-weight: bold;
      }
      .table-th {
        display: flex;
        align-items: center;
        justify-content: center;
        .img {
          width: 24px;
          margin-right: 16px;
        }
      }
    }
    .el-table__body {
      td {
        height: 80px;
        font-size: 16px;
        font-weight: bold;
        line-height: 72px;
      }
    }
  }
}
</style>
