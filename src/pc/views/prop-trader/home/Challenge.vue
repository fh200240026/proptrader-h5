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
          @click="handleChallengeTypeChange(item)"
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
          @click="handleAccountTypeChange(item)"
        >
          <img class="img" src="@/assets/images/logo/logo-v-gradient.png" alt="" />
          {{ item.label }}
        </div>
      </div>
    </div>
    <div class="select-con">
      <div class="select-title">{{ $t('PC.PROP_TRADER.HOME.CHALLENGE.ACCOUNT_BALANCE') }}</div>
      <div
        v-el-loading="{
          show: balanceLoading,
          background: 'rgba(0, 0, 0, 0.7)',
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
          @click="handleAccountBalanceChange(item)"
        >
          {{ `${item.value} USD` }}
        </div>
      </div>
    </div>
    <div class="quick-switch">
      <el-switch
        v-model="quick"
        size="large"
        :style="{
          '--el-switch-on-color': '#3b76ec',
          '--el-switch-off-color': '#172542'
        }"
      ></el-switch>
      <span style="margin-left: 10px">{{
        $t('PC.PROP_TRADER.HOME.CHALLENGE.QUICK_OVERVIEW')
      }}</span>
    </div>
    <!-- 非快速 -->
    <el-table
      v-if="!quick"
      :data="tableDataWithExpanded"
      class="challenge-table"
      row-key="id"
      ref="tableRef"
      @row-click="handleRowClick"
      :show-header="true"
      :span-method="spanMethod"
      :header-cell-class-name="headerCellClassName"
    >
      <el-table-column label="" min-width="200">
        <template #default="{ row }">
          <div v-if="!row.isExpanded" class="label-cell">
            <span>{{ row.title }}</span>
            <el-icon
              v-if="row.expandable"
              class="expand-icon"
              :class="{ 'is-expanded': expandedRows.includes(row.title) }"
              @click.stop="handleExpandClick(row)"
            >
              <ArrowDown />
            </el-icon>
          </div>
          <div v-else class="expanded-content-cell">
            <div v-html="row.expandContent" class="expand-content"></div>
            <div
              v-if="row.videoKey && DIALOG_CONFIG[row.videoKey]?.videoUrl"
              class="video-container"
            >
              <iframe
                width="560"
                height="315"
                :src="getEmbedVideoUrl(DIALOG_CONFIG[row.videoKey]?.videoUrl)"
                title="YouTube video player"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
              ></iframe>
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column
        v-if="challengeType !== 3"
        :label="`1.${stepSubtitleMap[challengeType][0]}`"
        min-width="300"
        prop="challenge"
        label-class-name="challenge-phase-header"
      >
        <template #default="scope">
          <div style="font-weight: bold">
            <span
              v-if="scope.$index === 0 && scope.row.discountRate !== 1 && challengeType !== 4"
              :style="{
                marginRight: '5px',
                textDecoration: 'line-through',
                textDecorationStyle: 'oblique',
                textDecorationThickness: '2px',
                fontSize: '12px'
              }"
              >${{ scope.row.originalPrice }}
            </span>
            <span :style="{ color: scope.$index === 0 ? '#3b76ec' : 'unset' }">{{
              scope.row.challenge
            }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column
        v-if="challengeType === 0 || challengeType === 4"
        :label="`2.${stepSubtitleMap[challengeType][1]}`"
        min-width="300"
        prop="evaluation"
        label-class-name="evaluation-phase-header"
      >
        <template #default="scope">
          <div :style="{ fontWeight: 'bold', color: scope.$index === 0 ? '#3b76ec' : 'unset' }">
            {{ scope.row.evaluation }}
          </div>
        </template>
      </el-table-column>
      <el-table-column
        label="Funded Account"
        min-width="350"
        prop="elite"
        label-class-name="prop-trader-header"
      >
        <template #default="scope">
          <div :style="{ fontWeight: 'bold', color: scope.$index === 0 ? '#3b76ec' : 'unset' }">
            <el-icon v-if="scope.row.elite === 'close'" size="24" class="close-icon"
              ><CircleCloseFilled
            /></el-icon>
            <span v-else>{{ scope.row.elite }}</span>
          </div>
        </template>
      </el-table-column>
    </el-table>
    <!-- 快速 -->
    <template v-else>
      <div class="table-header">{{ getQuickViewHeaderTitle() }}</div>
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
              <!-- Step 1 Fees or regular Fees row with original price (but not for Climber) -->
              <span
                v-if="challengeType !== 4 && scope.row[`${item.balance}&originalPrice`]"
                :style="{
                  marginRight: '5px',
                  textDecoration: 'line-through',
                  textDecorationStyle: 'oblique',
                  textDecorationThickness: '2px',
                  fontSize: '12px'
                }"
                >${{ scope.row[`${item.balance}&originalPrice`] }}
              </span>
              <span :style="{ color: '#3b76ec' }">{{ scope.row[item.balance] }}</span>
            </div>
            <div v-else-if="challengeType === 4 && scope.$index === 2" style="font-weight: bold">
              <!-- Step 2 Fees row with price styling (Climber only) -->
              <span :style="{ color: '#3b76ec' }">{{ scope.row[item.balance] }}</span>
            </div>
            <div v-else>{{ scope.row[item.balance] }}</div>
          </template>
        </el-table-column>
      </el-table>
    </template>

    <!-- Start Challenge Button -->
    <div class="start-challenge-section">
      <el-button
        type="primary"
        size="large"
        class="start-challenge-button"
        @click="handleStartChallenge"
      >
        {{ t('BUTTONS.START_CHALLENGE') }}
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { getAccountPriceDataApi } from '@/server/api/account-price'
import { useI18n } from 'vue-i18n'
import { watch, ref, computed } from 'vue'
import { CircleCloseFilled, ArrowDown } from '@element-plus/icons-vue'
import { DIALOG_CONFIG } from '@/config/dialog-config'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { trackType6 } from '@/server/api/save-event-tracking-log'

const router = useRouter()
const { t } = useI18n()

const tableRef = ref(null)

const handleExpandClick = row => {
  if (row.expandable) {
    if (expandedRows.value.includes(row.title)) {
      expandedRows.value = expandedRows.value.filter(title => title !== row.title)
    } else {
      // 挑战类型简介埋点
      trackType6._trackHomeChallengeIntro(row.title)
      expandedRows.value.push(row.title)
    }
  }
}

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
  },
  {
    label: t('HOME.ACCOUNTSIZE.CLIMBER'),
    value: 4
  }
]

const stepSubtitleMap = computed(() => ({
  3: { 0: 'Funded Account' },
  1: { 0: 'Evaluation', 1: 'Funded Account' },
  0: { 0: 'Challenge', 1: 'Evaluation', 2: 'Funded Account' },
  4: { 0: 'Warm up', 1: 'Step up', 2: 'Funded Account' }
}))

// 获取快速查看时的表头标题
const getQuickViewHeaderTitle = () => {
  switch (challengeType.value) {
    case 3: // Instant
      return 'Funded Account'
    case 1: // 1 Step
      return 'Evaluation Phase'
    case 4: // Climber
      return 'Warm up'
    case 0: // 2 Step
    default:
      return t('PC.PROP_TRADER.HOME.CHALLENGE.CHALLENGE_PHASE')
  }
}

// 杠杆
const leverage = ref(100)
const leverages = computed(() => {
  let arr = [
    {
      label: 'V Pro',
      value: 30
    }
  ]

  // 非极速挑战都显示Basic选项
  if (challengeType.value !== 3) {
    arr = [
      {
        label: 'V Basic',
        value: 100
      },
      ...arr
    ]
  }

  // 两步挑战的1k账户只显示Basic，不显示Pro
  if (challengeType.value === 0 && balance.value === 1000) {
    arr = arr.filter(item => item.value === 100)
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
    } else if (challengeType.value === 0 && balance.value === 1000) {
      leverage.value = 100
    }
    initBalance()
  }
)

// 监听balance变化，当两步挑战选择1k账户时自动设置为Basic
watch(
  () => balance.value,
  newBalance => {
    if (challengeType.value === 0 && newBalance === 1000) {
      leverage.value = 100
    }
  }
)

// quick
const quick = ref(false)

const data = computed(() => [
  ...(challengeType.value !== 3
    ? [
        {
          title: t('PC.PROP_TRADER.HOME.CHALLENGE.fees'),
          challenge:
            challengeType.value === 4
              ? `$${realBalance.value.firstStepPrice}`
              : `$${realBalance.value.price}`,
          evaluation:
            challengeType.value === 4
              ? `$${realBalance.value.secondStepPrice}`
              : t('PC.PROP_TRADER.HOME.CHALLENGE.Free'),
          elite: t('PC.PROP_TRADER.HOME.CHALLENGE.Refundable'),
          originalPrice: realBalance.value.originalPrice,
          discountRate: realBalance.value.discountRate,
          balance: realBalance.value.balance,
          expandable: true,
          expandContent: getFeesExpandContent(),
          videoKey: 'fees'
        }
      ]
    : []),
  {
    title: t('PC.PROP_TRADER.HOME.CHALLENGE.profitTarget'),
    challenge:
      challengeType.value === 3 ? 'close' : `$${realBalance.value.stepOneProfitTarget || 0}`,
    evaluation: `$${realBalance.value.stepTwoProfitTarget || 0}`,
    elite: 'close',
    expandable: true,
    expandContent: getProfitTargetExpandContent(),
    videoKey: 'profitTarget'
  },
  {
    title: t('PC.PROP_TRADER.HOME.CHALLENGE.maxDailyLoss'),
    challenge: `$${realBalance.value.stepOneMaxDailyLoss || realBalance.value.stepThreeMaxDailyLoss || 0}`,
    evaluation: `$${realBalance.value.stepTwoMaxDailyLoss || realBalance.value.stepThreeMaxDailyLoss || 0}`,
    elite: `$${realBalance.value.stepThreeMaxDailyLoss || 0}`,
    expandable: true,
    expandContent: getMaxDailyLossExpandContent(),
    videoKey: 'maxDailyLoss'
  },
  {
    title: t('PC.PROP_TRADER.HOME.CHALLENGE.maxTotalLoss'),
    challenge: `$${realBalance.value.stepOneMaxLoss || realBalance.value.stepThreeMaxLoss || 0}`,
    evaluation: `$${realBalance.value.stepTwoMaxLoss || realBalance.value.stepThreeMaxLoss || 0}`,
    elite: `$${realBalance.value.stepThreeMaxLoss || 0}`,
    expandable: true,
    expandContent: getMaxTotalLossExpandContent(),
    videoKey: 'maxTotalLoss'
  },
  {
    title: t('PC.PROP_TRADER.HOME.CHALLENGE.minTradeDays'),
    challenge: challengeType.value === 3 ? '7' : `${realBalance.value.stepOneTradeDays || 0}`,
    evaluation: `${realBalance.value.stepTwoTradeDays || 0}`,
    elite: 'close',
    expandable: true,
    expandContent: getMinTradingDaysExpandContent(),
    videoKey: 'minTradingDays'
  },
  ...(challengeType.value === 3
    ? [
        {
          title: 'Floating loss',
          challenge: t('PC.PROP_TRADER.HOME.CHALLENGE.Unlimited'),
          evaluation: t('PC.PROP_TRADER.HOME.CHALLENGE.Unlimited'),
          elite: '1%',
          expandable: false
        }
      ]
    : []),
  ...(challengeType.value !== 0 || balance.value !== 1000
    ? [
        {
          title: t('PC.PROP_TRADER.HOME.CHALLENGE.totalTradePeriod'),
          challenge: t('PC.PROP_TRADER.HOME.CHALLENGE.Unlimited'),
          evaluation: t('PC.PROP_TRADER.HOME.CHALLENGE.Unlimited'),
          elite: t('PC.PROP_TRADER.HOME.CHALLENGE.Unlimited'),
          expandable: false
        }
      ]
    : [])
])
const quickData = computed(() => {
  // For Climber phase, we need different row structure
  const isClimber = challengeType.value === 4

  const rows = isClimber
    ? [
        { title: t('PC.PROP_TRADER.HOME.CHALLENGE.accountBalance') },
        { title: 'Step 1 Fees' },
        { title: 'Step 2 Fees' },
        { title: t('PC.PROP_TRADER.HOME.CHALLENGE.profitTarget') },
        { title: t('PC.PROP_TRADER.HOME.CHALLENGE.maxDailyLoss') },
        { title: t('PC.PROP_TRADER.HOME.CHALLENGE.maxTotalLoss') },
        { title: t('PC.PROP_TRADER.HOME.CHALLENGE.minTradeDays') },
        { title: t('PC.PROP_TRADER.HOME.CHALLENGE.totalTradePeriod') }
      ]
    : [
        { title: t('PC.PROP_TRADER.HOME.CHALLENGE.accountBalance') },
        { title: t('PC.PROP_TRADER.HOME.CHALLENGE.fees') },
        { title: t('PC.PROP_TRADER.HOME.CHALLENGE.profitTarget') },
        { title: t('PC.PROP_TRADER.HOME.CHALLENGE.maxDailyLoss') },
        { title: t('PC.PROP_TRADER.HOME.CHALLENGE.maxTotalLoss') },
        { title: t('PC.PROP_TRADER.HOME.CHALLENGE.minTradeDays') },
        { title: t('PC.PROP_TRADER.HOME.CHALLENGE.totalTradePeriod') }
      ]

  balances.value.forEach(item => {
    if (isClimber) {
      // For Climber: different structure
      rows[0][`${item.value}`] = `${item.value} USD`
      rows[1][`${item.value}`] = `$${item.firstStepPrice || 0}` // Step 1 Fees
      rows[2][`${item.value}`] = `$${item.secondStepPrice || 0}` // Step 2 Fees
      rows[3][`${item.value}`] = `$${item.stepOneProfitTarget || 0}`
      rows[4][`${item.value}`] = `$${item.stepOneMaxDailyLoss || item.stepThreeMaxDailyLoss || 0}`
      rows[5][`${item.value}`] = `$${item.stepOneMaxLoss || item.stepThreeMaxLoss || 0}`
      rows[6][`${item.value}`] = `${item.stepOneTradeDays || 0}`
      rows[7][`${item.value}`] = t('PC.PROP_TRADER.HOME.CHALLENGE.Unlimited')
    } else {
      // For other phases: original logic
      rows[0][`${item.value}`] = `${item.value} USD`
      rows[1][`${item.value}`] = `$${item.price || 0}`
      rows[1][`${item.value}&originalPrice`] = item.originalPrice || ''
      rows[1][`${item.value}&discountRate`] = item.discountRate || 1
      // For Instant type, use stepThree values if stepOne is not available
      rows[2][`${item.value}`] =
        challengeType.value === 3 ? '-' : `$${item.stepOneProfitTarget || 0}`
      rows[3][`${item.value}`] = `$${item.stepOneMaxDailyLoss || item.stepThreeMaxDailyLoss || 0}`
      rows[4][`${item.value}`] = `$${item.stepOneMaxLoss || item.stepThreeMaxLoss || 0}`
      rows[5][`${item.value}`] = challengeType.value === 3 ? '7' : `${item.stepOneTradeDays || 0}`
      rows[6][`${item.value}`] = t('PC.PROP_TRADER.HOME.CHALLENGE.Unlimited')
    }
  })
  return rows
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

const expandedRows = ref([])
const handleRowClick = row => {
  if (!row.isExpanded && row.expandable) {
    if (expandedRows.value.includes(row.title)) {
      expandedRows.value = expandedRows.value.filter(title => title !== row.title)
    } else {
      // 挑战类型简介埋点
      trackType6._trackHomeChallengeIntro(row.title)
      expandedRows.value.push(row.title)
    }
  }
}

const tableDataWithExpanded = computed(() => {
  const result = []
  data.value.forEach((item, index) => {
    // 添加原始行，给每行一个唯一的id
    result.push({
      ...item,
      id: `row-${index}`,
      isExpanded: false
    })

    // 如果这行是展开状态，添加展开内容行
    if (item.expandable && expandedRows.value.includes(item.title)) {
      result.push({
        id: `expanded-${index}`,
        isExpanded: true,
        expandContent: item.expandContent,
        videoKey: item.videoKey, // 添加 videoKey 字段
        title: '',
        challenge: '',
        evaluation: '',
        elite: ''
      })
    }
  })
  return result
})

const getColspan = () => {
  let colCount = 1 // 第一列标题列
  if (challengeType.value !== 3) colCount++ // Challenge Phase列
  if (challengeType.value === 0 || challengeType.value === 4) colCount++ // Evaluation Phase列
  colCount++ // Prop Trader列
  return colCount
}

const spanMethod = ({ row, column, rowIndex, columnIndex }) => {
  if (row.isExpanded) {
    if (columnIndex === 0) {
      return {
        rowspan: 1,
        colspan: getColspan()
      }
    } else {
      return {
        rowspan: 0,
        colspan: 0
      }
    }
  }
  return {
    rowspan: 1,
    colspan: 1
  }
}

const headerCellClassName = ({ column }) => {
  if (column.label && column.label.includes('CHALLENGE_PHASE')) {
    return 'challenge-phase-header'
  }
  if (column.label && column.label.includes('EVALUATION_PHASE')) {
    return 'evaluation-phase-header'
  }
  if (column.label && column.label.includes('Prop Trader')) {
    return 'prop-trader-header'
  }
  return ''
}

// 展开内容获取函数
const getFeesExpandContent = () => {
  const isTwo = challengeType.value === 0 ? '_two' : ''
  const isInstant = challengeType.value === 3 ? '_instant' : ''
  const isClimber = challengeType.value === 4 ? '_climber' : ''
  return t(`TRADING_CONDITIONS_INFO.fees.message${isTwo}${isInstant}${isClimber}`)
}

const getProfitTargetExpandContent = () => {
  const isTwo = challengeType.value === 0 ? '_two' : ''
  const isInstant = challengeType.value === 3 ? '_instant' : ''
  const isClimber = challengeType.value === 4 ? '_climber' : ''
  return t(`TRADING_CONDITIONS_INFO.profitTarget.message${isTwo}${isInstant}${isClimber}`)
}

const getMaxDailyLossExpandContent = () => {
  const isTwo = challengeType.value === 0 ? '_two' : ''
  const isInstant = challengeType.value === 3 ? '_instant' : ''
  const isClimber = challengeType.value === 4 ? '_climber' : ''

  // 对于 Climber 类型，需要提供动态参数
  if (challengeType.value === 4) {
    const balance = realBalance.value.balance || 10000
    const maxDailyLoss = Math.abs(realBalance.value.stepOneMaxDailyLoss || 0)
    const dailyLossRate = ((maxDailyLoss / balance) * 100).toFixed(0)

    // 计算示例数值（参考 AccountSize.vue 的计算方式）
    const lossExample1 = (maxDailyLoss * 0.8).toLocaleString()
    const lossExample2 = (maxDailyLoss * 0.2).toLocaleString()
    const profitExample1 = (maxDailyLoss * 0.2).toLocaleString()
    const lossAffordable = (maxDailyLoss * 1.2).toLocaleString()
    const lossExample3 = (maxDailyLoss * 0.4).toLocaleString()
    const floatingLoss = (maxDailyLoss * 1.6).toLocaleString()
    const totalLoss = (maxDailyLoss * 1.2).toLocaleString()
    const dayProfit = (maxDailyLoss * 0.8).toLocaleString()
    const openLoss = (maxDailyLoss * 1.4).toLocaleString()
    const currentLoss = (maxDailyLoss * 0.6).toLocaleString()
    const midnightLoss = (maxDailyLoss * 1.2).toLocaleString()

    return t(`TRADING_CONDITIONS_INFO.maxDailyLoss.message_climber`, {
      dailyLossRate,
      balance: balance.toLocaleString(),
      maxDailyLoss: maxDailyLoss.toLocaleString(),
      lossExample1,
      lossExample2,
      profitExample1,
      lossAffordable,
      lossExample3,
      floatingLoss,
      totalLoss,
      dayProfit,
      openLoss,
      currentLoss,
      midnightLoss
    })
  }

  return t(`TRADING_CONDITIONS_INFO.maxDailyLoss.message${isTwo}${isInstant}${isClimber}`)
}

const getMaxTotalLossExpandContent = () => {
  const isTwo = challengeType.value === 0 ? '_two' : ''
  const isInstant = challengeType.value === 3 ? '_instant' : ''
  const isClimber = challengeType.value === 4 ? '_climber' : ''

  // 对于 Climber 类型，需要提供动态参数
  if (challengeType.value === 4) {
    const balance = realBalance.value.balance || 10000
    const maxTotalLoss = Math.abs(realBalance.value.stepOneMaxLoss || 0)
    const maxLossRate = ((maxTotalLoss / balance) * 100).toFixed(0)
    const remainPercent = (((balance - maxTotalLoss) / balance) * 100).toFixed(0)
    const remainAmount = (balance - maxTotalLoss).toLocaleString()

    return t(`TRADING_CONDITIONS_INFO.maxTotalLoss.message_climber`, {
      remainPercent,
      balance: balance.toLocaleString(),
      remainAmount,
      maxLossRate
    })
  }

  return t(`TRADING_CONDITIONS_INFO.maxTotalLoss.message${isTwo}${isInstant}${isClimber}`)
}

const getMinTradingDaysExpandContent = () => {
  const isTwo = challengeType.value === 0 ? '_two' : ''
  const isInstant = challengeType.value === 3 ? '_instant' : ''
  const isClimber = challengeType.value === 4 ? '_climber' : ''

  // 对于 Climber 类型，需要提供动态参数
  if (challengeType.value === 4) {
    const tradingDays = realBalance.value.stepOneTradeDays || 0
    return t(`TRADING_CONDITIONS_INFO.minTradingDays.message_climber`, {
      tradingDays
    })
  }

  return t(`TRADING_CONDITIONS_INFO.minTradingDays.message${isTwo}${isInstant}${isClimber}`)
}

// 获取展开内容的视频URL
const getExpandVideoUrl = row => {
  console.log('rowsssssss: ', row)
  if (!row.expandable || !row.videoKey) return ''

  if (!DIALOG_CONFIG[row.videoKey]?.videoUrl) return ''

  // 将YouTube URL转换为嵌入格式
  const videoUrl = DIALOG_CONFIG[row.videoKey].videoUrl
  try {
    const url = new URL(videoUrl)
    if (url.hostname === 'www.youtube.com' || url.hostname === 'youtube.com') {
      const videoId = url.searchParams.get('v')
      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}`
      }
    }
  } catch (e) {
    console.error('Invalid video URL:', e)
  }

  return ''
}

const getEmbedVideoUrl = videoUrl => {
  if (!videoUrl) return ''
  try {
    const url = new URL(videoUrl)
    if (url.hostname === 'www.youtube.com' || url.hostname === 'youtube.com') {
      const videoId = url.searchParams.get('v')
      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}`
      }
    }
  } catch (e) {
    console.error('Invalid video URL', e)
  }
  return ''
}

// 挑战类型选择处理函数
const handleChallengeTypeChange = item => {
  // 挑战类型埋点 - 传递实际的challengeType数值
  trackType6._trackHomeChallengeType(item.value.toString())
  challengeType.value = item.value
}

// 账户类型选择处理函数
const handleAccountTypeChange = item => {
  // 账户类型埋点 - 传递与AccountSection.vue一致的accountType值
  const accountType = item.value === 100 ? 'basic' : 'pro'
  trackType6._trackHomeAccountType(accountType)
  leverage.value = item.value
}

// 账户余额选择处理函数
const handleAccountBalanceChange = item => {
  // 账户余额埋点 - 传递实际的balance数值
  trackType6._trackHomeAccountBalance(item.value.toString())
  balance.value = item.value
}

const handleStartChallenge = () => {
  // 添加用户中心>Home底部>start challenge埋点
  trackType6._trackHomeBottomStart()

  // 根据leverage值确定accountType
  const accountType = leverage.value === 100 ? 'basic' : 'pro'

  // 跳转到购买页面，传递用户选择的参数
  router.push({
    name: ROUTES.PC.ADD_CHALLENGE,
    query: {
      challengeType: challengeType.value,
      balance: balance.value,
      accountType: accountType
    }
  })
}
</script>

<style lang="scss" scoped>
.challenge-container {
  padding: 96px 65px 30px;
  font-family: $font-family-sf-ui-display;
  background-color: #0e1117;

  *:not(.el-icon, .el-icon *) {
    font-family: $font-family-sf-ui-display;
  }

  .color-primary {
    color: $primary-color-home;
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
      background-color: $bg-dark-13;
      cursor: pointer;
      border-radius: 8px;

      &.active {
        background-color: $bg-dark-14;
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
    color: $primary-color-home;
    font-size: 16px;
    font-weight: bold;
  }

  :deep(.el-table .cell) {
    padding: 0 !important;
  }

  :deep(.close-icon) {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 24px;
    height: 24px;
  }

  :deep(.challenge-table) {
    background-color: transparent;

    .el-table__inner-wrapper {
      &::before {
        display: none;
      }
    }

    .el-table__header {
      tr {
        background-color: $bg-dark-13;
      }

      th {
        padding: 16px;
        color: #fff;
        background-color: $bg-dark-13;
        border-bottom: none;
      }
    }

    .el-table__body {
      tr {
        background-color: transparent;
      }

      td {
        padding: 16px;
        color: #fff;
        background-color: transparent;
        border-bottom: none;
      }

      td:first-child {
        border-right: none;
        font-weight: bold;
      }

      .el-table__row:last-child {
        td {
          border-bottom: none;
        }
      }
    }

    // 隐藏默认的展开图标但保持功能
    .el-table__expand-column {
      width: 0 !important;

      .cell {
        width: 0;
        padding: 0;
        overflow: hidden;
      }
    }

    .label-cell {
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: pointer;

      .expand-icon {
        transition: transform 0.3s;
        color: #fff;
        cursor: pointer;

        &.is-expanded {
          transform: rotate(180deg);
        }

        &:hover {
          opacity: 0.8;
        }
      }
    }

    .expanded-content {
      padding: 20px;
      background-color: #f5f5f5;
      margin-top: 10px;
      border-radius: 4px;

      p {
        margin: 0;
        color: #333;
        font-size: 14px;
        font-weight: 400;
        white-space: pre-wrap;
        line-height: 1.6;
      }
    }

    .expanded-content-cell {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 20px;
      color: #fff;
      font-size: 14px;
      background-color: $bg-dark-12;
      border-bottom: nne;

      .expand-content {
        width: 100%;
      }

      .video-container {
        position: relative;
        overflow: hidden;
        width: 50%;
        max-width: 600px;
        margin: 30px auto;
        border-radius: 8px;
        background-color: #000;
        aspect-ratio: 16/9;

        iframe {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          border: none;
          border-radius: 8px;
        }
      }

      p {
        width: 100%;
        margin: 0;
        color: #333;
        font-size: 14px;
        font-weight: 400;
        white-space: pre-wrap;
        line-height: 1.6;
      }
    }

    // 展开内容行样式
    tr:has(.expanded-content-cell) {
      td {
        background-color: #f5f5f5 !important;
        border-bottom: 1px dashed #c6c6c6;
        padding: 0;
      }

      td:first-child {
        border-right: none;
      }

      td:not(:first-child) {
        border-left: none;
      }
    }

    .el-table__row:hover > td {
      background-color: unset;
    }

    .el-table__row--striped > td {
      background-color: unset;
    }
  }

  .table-header {
    padding: 16px;
    color: #fff;
    text-align: center;
    background-color: $bg-dark-13;
    line-height: 1.2;

    // border-top-left-radius: 16px;
    // border-top-right-radius: 16px;
  }

  .start-challenge-section {
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 40px auto;
  }

  .start-challenge-button {
    width: 300px;
    height: 50px;
    color: #fff;
    font-size: 18px;
    font-weight: bold;
    border-radius: 8px;
    background-color: $primary-color-home;
    border: none;
    cursor: pointer;
    transition: background-color 0.3s ease;

    &:hover {
      opacity: 0.8;
    }
  }
}
</style>
