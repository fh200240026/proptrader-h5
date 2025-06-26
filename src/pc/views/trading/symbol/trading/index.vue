<template>
  <div class="trading-module">
    <div class="title">{{ $t('SYMBOL.TRADING.TITLE') }}</div>
    <div class="desc" v-html="$t('SYMBOL.TRADING.DESC')"></div>
    <div class="search-con">
      <img class="search-icon" :src="activedIcon" alt="" />
      <input
        v-model="searchValue"
        class="seach-input"
        :placeholder="t('SYMBOL.TRADING.SEARCH_PLACEHOLDER')"
      />
    </div>
    <!-- 过滤Symbol -->
    <div class="table-header">
      <div class="filter-buttons">
        <el-button
          v-for="filter in assetList"
          :key="filter"
          :type="currentAsset === filter ? 'primary' : 'default'"
          :class="{ active: currentAsset === filter }"
          @click="handleSymbolChange(filter)"
          class="filter-btn"
        >
          {{ filter }}
        </el-button>
      </div>
    </div>
    <el-collapse v-model="activeNames" class="collapse-con" expand-icon-position="left">
      <el-collapse-item v-for="item in currentSymbols" :key="item.symbol" :name="item.symbol">
        <template #title="{ isActive }">
          <div :class="['title-wrapper']">
            <b>({{ item.symbol }}) </b> {{ item.symbol_name }}
            <div
              :class="[
                'tag-con',
                { 'is-open': getIntervalsDay(geyCurrentDayId(), item.symbols_id) }
              ]"
            >
              {{
                $t(
                  `SYMBOL.TRADING.${getIntervalsDay(geyCurrentDayId(), item.symbols_id) ? 'OPEN' : 'CLOSE'}`
                )
              }}
            </div>
            <span
              v-if="!getIntervalsDay(geyCurrentDayId(), item.symbols_id)"
              :class="['market-con']"
              >Market will Open in {{ getTimeUntilNextOpening(item.symbols_id) }}
            </span>
          </div>
        </template>
        <div class="deatil-con">
          <div class="detail-list">
            <div class="detail-title">{{ $t('SYMBOL.TRADING.Information') }}</div>
            <div class="list-con">
              <div v-for="li in leftCon" :key="li.title" class="list-item">
                <div class="left" style="width: 69.7%">{{ li.title }}</div>
                <div class="right">
                  {{
                    `${['leverage_standard', 'leverage_swing'].includes(li.value) ? '1:' : ''}${item[li.value]}`
                  }}
                </div>
              </div>
              <div class="list-deatil">{{ $t('SYMBOL.TRADING.LIST_DESC') }}</div>
            </div>
          </div>
          <div class="detail-list">
            <div class="detail-title">
              {{ $t('SYMBOL.TRADING.Trading_Hours') }}{{ `(GMT+${gmt})` }}
            </div>
            <div class="list-con">
              <div v-for="day in rightCon" :key="day.title" class="list-item">
                <div class="left" style="width: 69.7%">{{ day.title }}</div>
                <div class="right">
                  {{ getIntervalsDay(day.value, item.symbols_id) || 'TRADING IS CLOSED' }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import activedIcon from '@/assets/images/pc/search-actived.png'
import { getLocalTime } from '@/utils'
import SymbolsData from '../symbols.json'
import dayjs from 'dayjs'
import { onMounted } from 'vue'

const props = defineProps({
  symbol: {
    type: String,
    default: ''
  }
})

const { t } = useI18n()
const gmt = 3

const assetList = ref(Array.from(new Set(SymbolsData.symbols.map(item => item.asset_class))))
const currentAsset = ref(assetList.value[0])
const handleSymbolChange = asset => {
  currentAsset.value = asset
}

const currentSymbols = computed(() => {
  return SymbolsData.symbols.filter(
    item =>
      item.asset_class === currentAsset.value &&
      (!searchValue.value || item.symbol.includes(searchValue.value))
  )
})

const searchValue = ref('')
const activeNames = []

const leftCon = ref([
  {
    title: t('SYMBOL.TRADING.CONTRACT_SIZE'),
    value: 'contract_size'
  },
  {
    title: t('SYMBOL.TRADING.MARGIN_PERCENT'),
    value: 'margin_percent'
  },
  {
    title: t('SYMBOL.TRADING.LEVERAGE_NORMAL'),
    value: 'leverage_standard'
  },
  {
    title: t('SYMBOL.TRADING.LEVERAGE_SWING'),
    value: 'leverage_swing'
  },
  {
    title: t('SYMBOL.TRADING.COMMISSION'),
    value: 'commission'
  },
  {
    title: t('SYMBOL.TRADING.COMMISSION_TYPE'),
    value: 'commission_type'
  }
])
const rightCon = ref([
  {
    title: t('SYMBOL.TRADING.MONDAY'),
    value: 0
  },
  {
    title: t('SYMBOL.TRADING.TUESDAY'),
    value: 1
  },
  {
    title: t('SYMBOL.TRADING.WEDNESDAY'),
    value: 2
  },
  {
    title: t('SYMBOL.TRADING.THURSDAY'),
    value: 3
  },
  {
    title: t('SYMBOL.TRADING.FRIDAY'),
    value: 4
  },
  {
    title: t('SYMBOL.TRADING.SATURDAY'),
    value: 5
  },
  {
    title: t('SYMBOL.TRADING.SUNDAY'),
    value: 6
  }
])

const getIntervalsDay = (id, symbolId) => {
  const obj = SymbolsData.symbols_intervals.find(
    item => item.day === id && item.symbols_id === symbolId
  )
  if (!obj) return ''

  return `${obj.start_utc} - ${obj.end_utc}`
}

const geyCurrentDayId = () => {
  const date = getLocalTime(gmt)
  if (date.getDay() === 0) {
    return 6
  }

  return date.getDay() - 1
}

const currentDate = ref(getLocalTime(gmt))
let time = null
onMounted(() => {
  time = setInterval(() => {
    currentDate.value = getLocalTime(gmt)
  }, 1000)
})

onBeforeUnmount(() => {
  clearInterval(time)
})

// 获取距离下一个开启日的时间差
/**
 * 计算当前时间到下一个开启日（指定星期几的00:05:00）的时间差
 * @param {Date} currentDate 当前时间（UTC+3）
 * @param {number} targetDay 目标星期几（0=周日, 1=周一, ..., 6=周六）
 * @returns {Object} 时间差 { days, hours, minutes, seconds, milliseconds }
 */
function getTimeUntilNextOpening(symbolId) {
  // 当前时间（UTC）
  const firstOpen = SymbolsData.symbols_intervals.find(item => item.symbols_id === symbolId)
  // 目标星期几（0=周日, 1=周一, ..., 6=周六）
  const targetDay = firstOpen.day === 6 ? 0 : firstOpen.day + 1
  // 1. 创建目标时间（下个星期几的 00:05:00）
  const targetDate = new Date(
    `${dayjs(currentDate.value).format('YYYY-MM-DD')} ${firstOpen.start_utc || '00:00:00'}`
  )

  // 2. 计算距离下个目标星期几的天数
  let daysUntilTarget = (targetDay - currentDate.value.getDay() + 7) % 7
  if (daysUntilTarget === 0) {
    // 如果今天就是目标星期几，检查是否已经过了 00:05:00
    if (currentDate.value >= targetDate) {
      daysUntilTarget = 7 // 下周同一天
    }
  }

  // 3. 设置目标日期
  targetDate.setDate(currentDate.value.getDate() + daysUntilTarget)

  // 4. 计算时间差（毫秒）
  const timeDiff = targetDate - currentDate.value

  // 5. 转换为天、小时、分钟、秒
  const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24))
  const hours = days * 24 + Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000)

  return `${hours < 10 ? `0${hours}` : hours}:${minutes < 10 ? `0${minutes}` : minutes}:${seconds < 10 ? `0${seconds}` : seconds}`
}
</script>

<style lang="scss" scoped>
.trading-module {
  padding: 0 229px 144px;

  .title {
    color: #064854;
    font-size: 40px;
    font-weight: bold;
    text-align: center;
    line-height: 72px;
    margin-bottom: 24px;
  }

  .desc {
    color: #333;
    font-size: 16px;
    line-height: 28px;
    margin-bottom: 28px;
  }

  .search-con {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
    height: 64px;
    color: #333;
    background-color: #fff;
    border-radius: 10px;
    transition: all 0.3s;
    margin-bottom: 44px;

    .search-icon {
      height: 28px;
      padding: 0 24px;
    }

    .seach-input {
      flex: 1;
      height: 100%;
      color: #333;
      font-size: 20px;
      background-color: transparent;
      border: none;
      outline: unset;

      &::placeholder {
        color: rgb(51 51 51 / 50%);
      }
    }
  }

  .table-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 40px;

    .filter-buttons {
      display: flex;

      // gap: 12px;

      .filter-btn {
        height: 40px;
        padding: 8px 16px;
        background: #fff;
        color: #333;
        font-size: 16px;
        font-weight: 600;
        min-width: 125px;
        border-radius: 6px;
        line-height: 72px;

        &:hover:not(:disabled) {
          border-color: $primary-color;
        }

        &.active {
          background: $primary-color;
          border-color: $primary-color;
          color: #fff;
        }

        &:disabled {
          opacity: 0.5;
          cursor: not-allowed;

          &:hover {
            border-color: rgb(255 255 255 / 30%);
            color: #333;
          }
        }
      }
    }

    .date-display {
      color: #fff;
      font-size: 32px;
      font-weight: 500;
      line-height: 72px;
    }
  }

  .collapse-con {
    box-shadow: 0 4px 10px 0 rgb(0 0 0 / 20%);

    :deep(.el-collapse-item__header) {
      height: 92px;
      gap: 20px;
      padding: 0 32px;
    }

    :deep(.el-collapse-item__wrap) {
      padding: 24px;
      background: #f2f2f2;

      .el-collapse-item__content {
        padding-bottom: 0;
      }
    }

    .title-wrapper {
      display: flex;
      align-items: center;
      font-size: 16px;
      font-weight: 500;

      .tag-con {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 32px;
        padding: 0 20px;
        background: rgb(255 53 72 / 15%);
        color: #ff3548;
        font-size: 14px;
        font-weight: bold;
        box-sizing: border-box;
        border-color: #ff3548;
        border-radius: 8px;
        margin-left: 16px;
        margin-right: 12px;

        &.is-open {
          background: rgb(2 199 180 / 15%);
          color: #02c7b4;
          border: 1px solid #02c7b4;
        }
      }

      .market-con {
        color: #ff3548;
        font-size: 14px;
        font-weight: 800;

        &.is-open {
          color: #02c7b4;
        }
      }
    }

    .deatil-con {
      display: flex;
      align-items: center;
      gap: 32px;

      .detail-list {
        flex: 1;

        .detail-title {
          font-size: 20px;
          font-weight: bold;
          line-height: 1;
          margin-top: 12px;
          margin-bottom: 16px;
        }

        .list-con {
          .list-item {
            display: flex;
            height: 64px;
            background-color: #fff;
            border-bottom: 1px solid #f2f2f2;

            &:first-child {
              border-top-left-radius: 12px;
              border-top-right-radius: 12px;
            }

            &:last-child {
              border-bottom: none;
              border-bottom-left-radius: 12px;
              border-bottom-right-radius: 12px;
            }

            .left,
            .right {
              display: flex;
              justify-content: center;
              align-items: center;
            }

            .right {
              flex: 1;
              background: #f9f9f9;
            }
          }
        }

        .list-deatil {
          height: 64px;
          color: #333;
          font-size: 14px;
          font-weight: bold;
          line-height: 64px;
        }
      }
    }
  }
}
</style>
