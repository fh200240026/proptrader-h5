<template>
  <div class="symbol-module">
    <div class="title">{{ $t('SYMBOL.SYMBOLS.TITLE') }}</div>
    <div class="content">
      <div class="tab-con">
        <div
          v-for="item in tabCon"
          :key="item"
          :class="{ 'tab-item': true, 'is-actived': actived === item.key }"
          @click="handleSwitch(item)"
        >
          <img class="img" :src="item.img" alt="" />
          <span>{{ item.label }}</span>
        </div>
      </div>
      <el-table class="table-con" :data="tableData" style="width: 100%">
        <el-table-column
          prop="forex"
          minWidth="20%"
          align="center"
          :label="$t('SYMBOL.SYMBOLS.SYMBOL')"
        >
          <template #default="scope">
            {{ scope.row.symbol }}
          </template>
        </el-table-column>
        <el-table-column
          prop="indices"
          minWidth="20%"
          align="center"
          :label="$t('SYMBOL.SYMBOLS.bidPrice')"
        >
          <template #default="scope">
            <span
              :class="{
                red: getValueState(scope.row, 'bid') === 'down',
                green: getValueState(scope.row, 'bid') === 'up'
              }"
            >
              {{ scope.row.bid ?? '--' }}
              <img
                v-if="getValueState(scope.row, 'bid')"
                :src="getValueState(scope.row, 'bid') === 'up' ? upImg : downImg"
                class="upordown"
                alt=""
              />
            </span>
          </template>
        </el-table-column>
        <el-table-column
          prop="crypto"
          minWidth="20%"
          align="center"
          :label="$t('SYMBOL.SYMBOLS.askPrice')"
        >
          <template #default="scope">
            {{ scope.row.ask ?? '--' }}
          </template>
        </el-table-column>
        <el-table-column
          prop="commodities"
          minWidth="20%"
          align="center"
          :label="$t('SYMBOL.SYMBOLS.spread')"
        >
          <template #default="scope">
            {{ scope.row.spread ?? '--' }}
          </template>
        </el-table-column>
        <el-table-column
          prop="custom"
          minWidth="20%"
          align="center"
          :label="$t('SYMBOL.SYMBOLS.commission')"
        >
          <template #default="scope">
            {{ scope.row.commission }}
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
import upImg from '@/assets/images/pc/symbol/up.png'
import downImg from '@/assets/images/pc/symbol/down.png'
import useWs from '@/utils/useWs'
import SymbolsData from '../symbols.json'

const { t } = useI18n()
const actived = ref('crypto')
const tabCon = ref([
  {
    key: 'forex',
    img: forexImg,
    label: t('SYMBOL.SYMBOLS.FOREX'),
    symbols: [
      'EURUSD',
      'GBPUSD',
      'EURGBP',
      'USDJPY',
      'USDCAD',
      'USDCHF',
      'AUDUSD',
      'GBPJPY',
      'AUDJPY',
      'NZDUSD'
    ]
  },
  {
    key: 'indices',
    img: indicesImg,
    label: t('SYMBOL.SYMBOLS.INDICES'),
    symbols: [
      'US30.cash',
      'US100.cash',
      'US500.cash',
      'US2000.cash',
      'GER40.cash',
      'UK100.cash',
      'EU50.cash',
      'JP225.cash',
      'HK50.cash',
      'AUS200.cash'
    ]
  },
  {
    key: 'crypto',
    img: cryptoImg,
    label: t('SYMBOL.SYMBOLS.CRYPTO'),
    symbols: [
      'BTCUSD',
      'ETHUSD',
      'LTCUSD',
      'XRPUSD',
      'DASHUSD',
      'XMRUSD',
      'ADAUSD',
      'DOGEUSD',
      'DOTUSD',
      'NEOUSD'
    ]
  },
  {
    key: 'commodities',
    img: commoditiesImg,
    label: t('SYMBOL.SYMBOLS.COMMODITIES'),
    symbols: [
      'XAUUSD',
      'XAGUSD',
      'XPDUSD',
      'XPTUSD',
      'USOIL.cash',
      'UKOIL.cash',
      'COCOA.c',
      'COFFEE.c',
      'SOYBEAN.c',
      'WHEAT.c'
    ]
  },
  {
    key: 'custom',
    img: customImg,
    label: t('SYMBOL.SYMBOLS.CUSTOM'),
    symbols: []
  }
])
const oldSymbolData = ref({})
const symbolData = ref({})
const tableData = computed(() => {
  const symbols = tabCon.value.find(item => item.key === actived.value).symbols
  return symbols.map(item => ({
    symbol: item,
    bid: symbolData.value[item]?.bid,
    ask: symbolData.value[item]?.ask,
    spread: symbolData.value[item]?.spread,
    commission: SymbolsData.symbols.find(symbol => symbol.symbol === item)?.commission || 0
  }))
})

const { ws, initWs } = useWs({
  useHeartSend: false,
  onMessage: async event => {
    try {
      const data = JSON.parse(event.data)
      switch (data.eventType) {
        case 'symbolTick':
          if (symbolData.value[data.payload.symbol]) {
            oldSymbolData.value[data.payload.symbol] = symbolData.value[data.payload.symbol]
          }
          symbolData.value[data.payload.symbol] = data.payload
          symbolData.value[data.payload.symbol].spread = Number(
            ((data.payload.ask || 0) - (data.payload.bid || 0)).toFixed(5)
          )
          break
        case 'wsAck':
          handleSwitch({
            key: actived.value
          })
          break
      }
    } catch (error) {
      console.log(error)
    }
  }
})
initWs('wss://gw2.ftmo.com/market/v1/ticks/ws/')

const handleSwitch = ({ key }) => {
  const oldSymbols = tabCon.value.find(item => item.key === actived.value).symbols || []
  ws?.value?.send(
    JSON.stringify({
      eventType: 'wsTickStreamRemoveSymbols',
      payload: {
        symbols:
          key === actived.value
            ? []
            : oldSymbols.map(item => ({
                symbol: item,
                source: 'ctrader'
              }))
      }
    })
  )
  actived.value = key
  const newSymbols = tabCon.value.find(item => item.key === actived.value).symbols || []
  if (newSymbols.length === 0) return
  ws?.value?.send(
    JSON.stringify({
      eventType: 'wsTickStreamAddSymbols',
      payload: {
        symbols: newSymbols.map(item => ({
          symbol: item,
          source: 'ctrader'
        }))
      }
    })
  )
}

const getValueState = (row, key) => {
  if (!oldSymbolData.value[row.symbol]) return null
  return oldSymbolData.value[row.symbol][key] > row[key] ? 'down' : 'up'
}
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
      width: 20%;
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
        .red {
          color: #ff0000;
        }
        .green {
          color: #00c7b4;
        }
        .upordown {
          height: 12px;
          margin-left: 8px;
        }
      }
    }
  }
}
</style>
@/pc/views/trading/symbol/symbols/useWs
