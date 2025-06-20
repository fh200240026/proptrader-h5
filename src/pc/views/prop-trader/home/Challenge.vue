<template>
  <div class="challenge-container">
    <div class="title">{{ $t('PC.PROP_TRADER.HOME.CHALLENGE.TITLE') }}</div>
    <div class="title color-primary mb-12">{{ $t('PC.PROP_TRADER.HOME.CHALLENGE.TITLE1') }}</div>
    <div class="select-con">
      <div class="select-title">{{ $t('PC.PROP_TRADER.HOME.CHALLENGE.CHALLENGE_TYPE') }}</div>
      <div class="select-list">
        <div
          v-for="item in challengeTypes"
          :key="item.value"
          :class="[
            'select-item',
            {
              active: challengeType === item.value
            }
          ]"
          @click="challengeType = item.value"
        >
          {{ item.label }}
        </div>
      </div>
    </div>
    <div class="select-con">
      <div class="select-title">{{ $t('PC.PROP_TRADER.HOME.CHALLENGE.ACCOUNT_TYPE') }}</div>
      <div class="select-list">
        <div
          v-for="item in leverages"
          :key="item.value"
          :class="[
            'select-item',
            {
              active: leverage === item.value
            }
          ]"
          @click="leverage = item.value"
        >
          <img class="img" src="@/assets/images/logo/logo-v-color.png" alt="" />
          {{ item.label }}
        </div>
      </div>
    </div>
    <div class="select-con">
      <div class="select-title">{{ $t('PC.PROP_TRADER.HOME.CHALLENGE.ACCOUNT_BALANCE') }}</div>
      <div
        v-el-loading="{
          show: balanceLoading,
          background: '#e8e9ed',
          height: '100%'
        }"
        class="select-list"
      >
        <div
          v-for="item in balances"
          :key="item.value"
          :class="[
            'select-item',
            {
              active: balance === item.value
            }
          ]"
          @click="balance = item.value"
        >
          {{ `${item.value} USD` }}
        </div>
      </div>
    </div>
    <div class="quick-switch">
      <el-switch v-model="quick" size="large"></el-switch>
      <span style="margin-left: 10px">{{
        $t('PC.PROP_TRADER.HOME.CHALLENGE.QUICK_OVERVIEW')
      }}</span>
    </div>
    <!-- 非快速 -->
    <el-table v-if="!quick" :data="data" class="challenge-table">
      <el-table-column label="" min-width="200" prop="title"> </el-table-column>
      <el-table-column
        v-if="challengeType !== 3"
        :label="`1.${$t('PC.PROP_TRADER.HOME.CHALLENGE.CHALLENGE_PHASE')}`"
        min-width="200"
        prop="challenge"
      >
        <template #default="scope">
          <div style="font-weight: bold">
            <span
              v-if="scope.$index === 0 && scope.row.discountRate !== 1"
              :style="{
                marginRight: '5px',
                textDecoration: 'line-through',
                textDecorationStyle: 'oblique',
                textDecorationThickness: '2px',
                fontSize: '12px'
              }"
              >${{ scope.row.originalPrice }}
            </span>
            <span :style="{ color: scope.$index === 0 ? '#e35728' : 'unset' }">{{
              scope.row.challenge
            }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column
        v-if="challengeType === 0"
        :label="`2.${$t('PC.PROP_TRADER.HOME.CHALLENGE.EVALUATION_PHASE')}`"
        min-width="200"
        prop="evaluation"
      >
        <template #default="scope">
          <div :style="{ fontWeight: 'bold', color: scope.$index === 0 ? '#e35728' : 'unset' }">
            {{ scope.row.evaluation }}
          </div>
        </template>
      </el-table-column>
      <el-table-column
        :label="
          challengeType === 3
            ? '1.Prop Trader'
            : challengeType === 1
              ? '2.Prop Trader'
              : '3.Prop Trader'
        "
        min-width="200"
        prop="elite"
      >
        <template #default="scope">
          <div :style="{ fontWeight: 'bold', color: scope.$index === 0 ? '#e35728' : 'unset' }">
            <el-icon v-if="scope.row.elite === 'close'"><CircleCloseFilled /></el-icon>
            <span v-else>{{ scope.row.elite }}</span>
          </div>
        </template>
      </el-table-column>
    </el-table>
    <!-- 快速 -->
    <template v-else>
      <div class="table-header">{{ $t('PC.PROP_TRADER.HOME.CHALLENGE.CHALLENGE_PHASE') }}</div>
      <el-table :data="quickData" :show-header="false" class="challenge-table">
        <el-table-column label="" min-width="200" prop="title"> </el-table-column>
        <el-table-column
          v-for="item in balances"
          :key="item.balance"
          label=""
          min-width="200"
          :prop="item.balance"
        >
          <template #default="scope">
            <div v-if="scope.$index === 1" style="font-weight: bold">
              <span
                :style="{
                  marginRight: '5px',
                  textDecoration: 'line-through',
                  textDecorationStyle: 'oblique',
                  textDecorationThickness: '2px',
                  fontSize: '12px'
                }"
                >${{ scope.row[[`${item.balance}&originalPrice`]] }}
              </span>
              <span :style="{ color: '#e35728' }">{{ scope.row[item.balance] }}</span>
            </div>
            <div v-else>{{ scope.row[item.balance] }}</div>
          </template>
        </el-table-column>
      </el-table>
    </template>
  </div>
</template>

<script setup>
import { getAccountPriceDataApi } from '@/server/api/account-price'
import { t } from '@/plugins/i18n'
import { watch } from 'vue'
import { CircleCloseFilled } from '@element-plus/icons-vue'
const challengeType = ref(0)
// 挑战类型选项
const challengeTypes = [
  {
    label: t('PC.PROP_TRADER.HOME.CHALLENGE.INSTANT'),
    value: 3
  },
  {
    label: t('PC.PROP_TRADER.HOME.CHALLENGE.STEP1'),
    value: 1
  },
  {
    label: t('PC.PROP_TRADER.HOME.CHALLENGE.STEP2'),
    value: 0
  }
]

// 杠杆
const leverage = ref(100)
const leverages = computed(() => {
  let arr = [
    {
      label: 'VBS Pro',
      value: 30
    }
  ]
  if (challengeType.value !== 3) {
    arr = [
      {
        label: 'VBS Basic',
        value: 100
      },
      ...arr
    ]
  }

  return arr
})

// 获取accountBlance
const balanceLoading = ref(false)
const balance = ref(null)
const balances = ref([])
const realBalance = computed(() => balances.value.find(item => item.value === balance.value) || {})
const initBalance = async () => {
  try {
    balanceLoading.value = true
    const { data } = await getAccountPriceDataApi({
      challengeType: challengeType.value
    })
    balances.value = data?.options || []
    balance.value = balances.value[0]?.value
  } finally {
    balanceLoading.value = false
  }
}
initBalance()

watch(
  () => challengeType.value,
  () => {
    if (challengeType.value === 3) {
      leverage.value = 30
    }
    initBalance()
  }
)

// quick
const quick = ref(false)

const data = computed(() => [
  ...(challengeType !== 3
    ? [
        {
          title: t('PC.PROP_TRADER.HOME.CHALLENGE.fees'),
          challenge: `$${realBalance.value.price}`,
          evaluation: t('PC.PROP_TRADER.HOME.CHALLENGE.Free'),
          elite: t('PC.PROP_TRADER.HOME.CHALLENGE.Refundable'),
          originalPrice: realBalance.value.originalPrice,
          discountRate: realBalance.value.discountRate,
          balance: realBalance.value.balance
        }
      ]
    : []),
  {
    title: t('PC.PROP_TRADER.HOME.CHALLENGE.profitTarget'),
    challenge: `$${realBalance.value.stepOneProfitTarget}`,
    evaluation: `$${realBalance.value.stepTwoProfitTarget}`,
    elite: 'close'
  },
  {
    title: t('PC.PROP_TRADER.HOME.CHALLENGE.maxDailyLoss'),
    challenge: `$${realBalance.value.stepOneMaxDailyLoss}`,
    evaluation: `$${realBalance.value.stepTwoMaxDailyLoss}`,
    elite: `$${realBalance.value.stepThreeMaxDailyLoss}`
  },
  {
    title: t('PC.PROP_TRADER.HOME.CHALLENGE.maxTotalLoss'),
    challenge: `$${realBalance.value.stepOneMaxLoss}`,
    evaluation: `$${realBalance.value.stepTwoMaxLoss}`,
    elite: `$${realBalance.value.stepThreeMaxLoss}`
  },
  {
    title: t('PC.PROP_TRADER.HOME.CHALLENGE.minTradeDays'),
    challenge: `${realBalance.value.stepOneTradeDays}`,
    evaluation: `${realBalance.value.stepTwoTradeDays}`,
    elite: 'close'
  },
  {
    title: t('PC.PROP_TRADER.HOME.CHALLENGE.totalTradePeriod'),
    challenge: t('PC.PROP_TRADER.HOME.CHALLENGE.Unlimited'),
    evaluation: t('PC.PROP_TRADER.HOME.CHALLENGE.Unlimited'),
    elite: t('PC.PROP_TRADER.HOME.CHALLENGE.Unlimited')
  }
])
const quickData = computed(() => {
  const v1 = {
    title: t('PC.PROP_TRADER.HOME.CHALLENGE.accountBalance')
  }
  const v2 = {
    title: t('PC.PROP_TRADER.HOME.CHALLENGE.fees')
  }
  const v3 = {
    title: t('PC.PROP_TRADER.HOME.CHALLENGE.profitTarget')
  }
  const v4 = {
    title: t('PC.PROP_TRADER.HOME.CHALLENGE.maxDailyLoss')
  }
  const v5 = {
    title: t('PC.PROP_TRADER.HOME.CHALLENGE.maxTotalLoss')
  }
  const v6 = {
    title: t('PC.PROP_TRADER.HOME.CHALLENGE.minTradeDays')
  }
  const v7 = {
    title: t('PC.PROP_TRADER.HOME.CHALLENGE.totalTradePeriod')
  }
  balances.value.forEach(item => {
    v1[`${item.value}`] = `${item.value} USD`
    v2[`${item.value}`] = `$${item.price}`
    v2[`${item.value}&originalPrice`] = item.originalPrice
    v2[`${item.value}&discountRate`] = item.discountRate
    v3[`${item.value}`] = `$${item.stepOneProfitTarget}`
    v4[`${item.value}`] = `$${item.stepOneMaxDailyLoss}`
    v5[`${item.value}`] = `$${item.stepOneMaxLoss}`
    v6[`${item.value}`] = `${item.stepOneTradeDays}`
    v7[`${item.value}`] = t('PC.PROP_TRADER.HOME.CHALLENGE.Unlimited')
  })
  return [v1, v2, v3, v4, v5, v6, v7]
})

const quickColumns = computed(() => [
  {
    label: '',
    prop: 'title',
    minWidth: 200
  },
  ...balances.value.map(item => ({
    label: '',
    prop: item.balance,
    minWidth: 200
  }))
])
</script>

<style lang="scss" scoped>
.challenge-container {
  padding: 96px 65px 30px;
  background-color: #e8e9ed;

  .color-primary {
    color: $primary-color;
  }

  .mb-12 {
    margin-bottom: 12px;
  }

  .title {
    font-size: 40px;
    font-weight: 600;
    text-align: center;
    line-height: 1.05;
  }

  .select-con {
    margin-bottom: 46px;
    min-height: unset !important;
  }

  .select-title {
    font-size: 30px;
    font-weight: bold;
    margin-bottom: 10px;
  }

  .select-list {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 18px;

    .select-item {
      display: flex;
      justify-content: center;
      align-items: center;
      width: calc(25% - 18px);
      height: 50px;
      font-size: 16px;
      font-weight: bold;
      background-color: #f4f4f4;
      cursor: pointer;
      border-radius: 8px;

      &.active {
        background-color: #06869c;
        color: #fff;
      }

      .img {
        margin-right: 5px;
        height: 32px;
      }
    }
  }

  .quick-switch {
    display: flex;
    align-items: center;
    margin-bottom: 20px;
    color: rgb(3 72 84);
    font-size: 16px;
    font-weight: bold;
  }

  :deep(.challenge-table) {
    .el-table__header {
      th {
        padding: 16px;
      }

      th:nth-child(2) {
        background-color: #818181;
        color: #fff;
      }

      th:nth-child(3) {
        background: linear-gradient(to right, #06869c 10%, #034854 100%);
        color: #fff;
      }

      th:nth-child(4) {
        background: linear-gradient(to right, #eb8462 10%, #f56a00 100%);
        color: #fff;
      }
    }

    .el-table__body {
      td {
        padding: 16px;
        color: rgba(#000, 0.88);
      }
    }
  }

  .table-header {
    padding: 16px;
    color: #fff;
    text-align: center;
    background-color: #818181;
    line-height: 1.2;
    border-top-left-radius: 16px;
    border-top-right-radius: 16px;
  }
}
</style>
