<template>
  <div class="current-results-chart" v-pseudo-class:before="'gradient-bg-header'">
    <div class="chart-header">
      <h3 class="title">
        {{ t('ACCOUNT_DETAIL.CURRENT_RESULTS_CHART.TITLE') }}
      </h3>
      <!-- <img src="@/assets/images/icon_xiangqing@2x.png" class="info-icon" @click="handleInfoClick" /> -->
    </div>
    <div class="chart-wrapper">
      <div class="chart-container-wrapper">
        <div v-show="hasData" class="chart-container" ref="chartRef"></div>
      </div>
      <div v-show="!hasData" class="no-data-tip-wrapper">
        <div class="no-data-tip">
          <div class="tip-icon">
            <van-icon name="warning-o" />
          </div>
          <div class="tip-text">
            {{ t('ACCOUNT_DETAIL.CURRENT_RESULTS_CHART.NO_DATA_MESSAGE') }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, computed, nextTick } from 'vue'
import { showToast } from 'vant'
import { useI18n } from 'vue-i18n'
import { use } from 'echarts/core'
import { LineChart } from 'echarts/charts'
import {
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
  DataZoomComponent
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import * as echarts from 'echarts/core'

const { t } = useI18n()

use([
  CanvasRenderer,
  LineChart,
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
  DataZoomComponent
])

const props = defineProps({
  results: {
    type: Object,
    default: () => ({})
  }
})

const chartRef = ref(null)
let chart = null
let resizeObserver = null

const hasData = computed(() => {
  const result = props.results?.currentResults?.length > 0
  console.log('hasData computed:', {
    currentResults: props.results?.currentResults,
    result
  })
  return result
})

// 控制是否使用测试数据的常量，在生产环境下强制为false
// const USE_TEST_DATA = import.meta.env.PROD ? false : true
const USE_TEST_DATA = false

// 添加临时数据转换函数
const getTestBalance = value => {
  // 生成1000到5000之间的随机波动范围
  const range = Math.floor(Math.random() * (5000 - 1000 + 1)) + 1000
  const fluctuation = Math.random() * range - range / 2
  return value + fluctuation
}

// 添加测试数据扩充函数
const expandTestData = (originalData = [], repeatTimes = 3) => {
  if (!originalData?.length) return []

  let expandedData = []
  for (let i = 0; i < repeatTimes; i++) {
    const newData = originalData.map(item => ({
      ...item,
      ticket: `${item.ticket}_${i}`,
      balance: item.balance + (Math.random() * 1000 - 500) // 添加一些随机波动
    }))
    expandedData = expandedData.concat(newData)
  }
  return expandedData
}

// 初始化图表
const initChart = () => {
  console.log('initChart called:', {
    chartRef: chartRef.value,
    hasData: hasData.value,
    currentResults: props.results?.currentResults
  })

  if (!chartRef.value) {
    console.log('chartRef is not ready')
    return
  }

  try {
    // 销毁旧的实例
    if (chart) {
      console.log('disposing old chart instance')
      chart.dispose()
      chart = null
    }

    // 创建新的实例
    console.log('creating new chart instance')
    chart = echarts.init(chartRef.value, null, {
      renderer: 'canvas',
      devicePixelRatio: window.devicePixelRatio
    })
    console.log('chart created:', !!chart)
    updateChart()
  } catch (error) {
    console.error('Failed to initialize chart:', error)
  }
}

// 更新图表数据
const updateChart = () => {
  console.log('updateChart called:', {
    chart: !!chart,
    hasData: hasData.value,
    currentResults: props.results?.currentResults
  })

  if (!chart || !hasData.value) {
    console.log('chart or data not ready')
    return
  }

  try {
    // 根据USE_TEST_DATA决定使用哪种数据
    const chartData = USE_TEST_DATA
      ? expandTestData(props.results?.currentResults, 5)
      : props.results?.currentResults

    const option = {
      grid: {
        top: 20,
        right: 20,
        bottom: 30,
        left: 60,
        containLabel: false
      },
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        borderColor: 'rgba(255, 255, 255, 0.2)',
        borderWidth: 1,
        padding: [8, 12],
        textStyle: {
          color: '#fff',
          fontSize: 12,
          lineHeight: 20
        },
        position: function (point, params, dom, rect, size) {
          const chartWidth = size.viewSize[0]
          const chartHeight = size.viewSize[1]
          const tooltipWidth = size.contentSize[0]
          const tooltipHeight = size.contentSize[1]
          const gap = 20 // 与点的间距
          const threshold = chartWidth * 0.1 // 超出图表10%的阈值

          let x = point[0]
          let y = point[1]

          // 水平方向定位
          const rightSpace = chartWidth - (x + tooltipWidth + gap)
          if (rightSpace < -threshold) {
            // 只有当右侧超出阈值时才切换到左侧
            x = x - tooltipWidth - gap
          } else {
            // 默认或右侧空间足够时显示在右侧
            x = x + gap
          }

          // 垂直方向定位
          if (y - tooltipHeight - gap > 0) {
            // 如果上方有足够空间，显示在上方
            y = y - tooltipHeight - gap
          } else if (y + tooltipHeight + gap < chartHeight) {
            // 如果下方有足够空间，显示在下方
            y = y + gap
          } else {
            // 如果上下都不够，居中显示
            y = y - tooltipHeight / 2
          }

          return [x, y]
        },
        formatter: function (params) {
          const balanceData = params.find(item => item.seriesName === 'Balance')
          if (!balanceData) return ''

          const trade = props.results?.currentResults?.[balanceData.dataIndex]
          const lines = [
            `Number of trades: ${balanceData.dataIndex + 1}`,
            `Ticket: ${trade?.ticket || ''}`,
            `Time: ${trade?.time || ''}`,
            `Balance: $${balanceData.data}`
          ]
          return lines.join('<br/>')
        }
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: chartData.map((_, index) => index + 1) || [],
        axisLine: {
          onZero: false,
          show: false
        },
        axisTick: {
          show: true,
          inside: false,
          length: 4,
          alignWithLabel: true,
          interval: 0,
          lineStyle: {
            color: '#bbb',
            width: 1
          }
        },
        axisLabel: {
          show: true,
          interval: 'auto',
          color: '#ddd',
          fontSize: 13,
          margin: 12
        },
        splitLine: {
          show: false
        }
      },
      yAxis: {
        type: 'value',
        position: 'left',
        axisLine: {
          show: true,
          lineStyle: {
            color: '#bbb',
            opacity: 0.7,
            width: 1
          }
        },
        axisTick: {
          show: false
        },
        axisLabel: {
          color: '#ddd',
          fontSize: 13,
          margin: 0,
          padding: [0, 10, 0, 10],
          formatter: value => value,
          align: 'right',
          verticalAlign: 'middle'
        },
        splitLine: {
          show: true,
          lineStyle: {
            color: '#bbb',
            opacity: 0.5,
            type: 'solid',
            width: 1
          }
        }
      },
      series: [
        {
          name: 'Profit Target',
          type: 'line',
          data: chartData.map(() => props.results?.profitTarget) || [],
          smooth: false,
          symbol: 'circle',
          showSymbol: false,
          symbolSize: 6,
          lineStyle: {
            color: '#32BBC9',
            width: 1.5
          }
        },
        {
          name: 'Balance',
          type: 'line',
          data:
            chartData.map(item => (USE_TEST_DATA ? getTestBalance(item.balance) : item.balance)) ||
            [],
          smooth: false,
          symbol: 'circle',
          showSymbol: false,
          symbolSize: 6,
          lineStyle: {
            color: '#CCE658',
            width: 1.5
          }
        },
        {
          name: 'Max Loss',
          type: 'line',
          data: chartData.map(() => props.results?.maxLoss) || [],
          smooth: false,
          symbol: 'circle',
          showSymbol: false,
          symbolSize: 6,
          lineStyle: {
            color: '#F15B44',
            width: 1.5
          }
        }
      ],
      dataZoom: [
        {
          type: 'inside',
          xAxisIndex: 0,
          start: 0,
          end: (6 / chartData.length) * 100,
          zoomOnMouseWheel: true,
          moveOnMouseWheel: true,
          preventDefaultMouseMove: false,
          rangeMode: ['value', 'value']
        },
        {
          type: 'inside',
          yAxisIndex: 0,
          start: 0,
          end: 100,
          zoomOnMouseWheel: true,
          moveOnMouseWheel: true,
          preventDefaultMouseMove: false,
          rangeMode: ['value', 'value']
        }
      ]
    }

    console.log('setting chart option')
    chart.setOption(option, true)
    console.log('chart option set')
  } catch (error) {
    console.error('Failed to update chart:', error)
  }
}

// 监听数据变化
watch(
  () => props.results,
  newVal => {
    console.log('results changed:', {
      newVal,
      hasData: hasData.value,
      chart: !!chart,
      chartRef: !!chartRef.value
    })

    if (hasData.value) {
      nextTick(() => {
        console.log('nextTick in watch')
        try {
          if (!chart && chartRef.value) {
            console.log('initializing chart on data change')
            initChart()
          } else if (chart) {
            console.log('updating chart on data change')
            updateChart()
          }
        } catch (error) {
          console.error('Failed to reinitialize chart:', error)
        }
      })
    }
  },
  { deep: true }
)

// 处理窗口大小变化
const handleResize = () => {
  if (chart) {
    try {
      chart.resize()
    } catch (error) {
      console.error('Failed to resize chart:', error)
    }
  }
}

// 处理信息图标点击
const handleInfoClick = () => {
  showToast({
    message: t('ACCOUNT_DETAIL.CURRENT_RESULTS_CHART.INFO_MESSAGE'),
    position: 'middle'
  })
}

onMounted(() => {
  console.log('component mounted')
  // 使用 ResizeObserver 监听容器尺寸变化
  resizeObserver = new ResizeObserver(entries => {
    const entry = entries[0]
    if (entry && entry.contentRect.width > 0 && entry.contentRect.height > 0) {
      if (hasData.value) {
        if (!chart) {
          console.log('initializing chart on resize')
          initChart()
        } else {
          console.log('resizing chart')
          chart.resize()
        }
      }
    }
  })

  if (chartRef.value) {
    console.log('observing chart container')
    resizeObserver.observe(chartRef.value)
  }

  window.addEventListener('resize', handleResize)

  // 添加触摸事件调试
  if (chartRef.value) {
    chartRef.value.addEventListener('touchstart', e => {
      console.log('touchstart', e.touches.length)
    })
    chartRef.value.addEventListener('touchmove', e => {
      console.log('touchmove', e.touches.length)
    })
  }
})

onUnmounted(() => {
  console.log('component unmounting')
  if (resizeObserver) {
    resizeObserver.disconnect()
    resizeObserver = null
  }

  if (chart) {
    chart.dispose()
    chart = null
  }

  window.removeEventListener('resize', handleResize)
})
</script>

<style lang="scss" scoped>
.current-results-chart {
  width: 335px;
  padding: 20px 10px 16px;
  background: rgb(255 255 255 / 6%);
  border-radius: 12px;

  .chart-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 0 0 20px 6px;

    .title {
      margin: 0;
      color: $text-white-0;
      font-family: $font-family-bold;
      font-size: $font-size-large;
    }

    .info-icon {
      width: 20px;
      height: 20px;
      cursor: pointer;
    }
  }

  .chart-wrapper {
    position: relative;
    width: 100%;
    height: 410px;
    border-radius: 13px;
  }

  .chart-container-wrapper {
    position: absolute;
    top: 0;
    left: 0;
    width: calc(100% + 30px);
    margin-left: -15px;
    height: 100%;
  }

  .chart-container {
    width: 100%;
    height: 100%;
    touch-action: none;
    user-select: none;
  }

  .no-data-tip-wrapper {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: 1px solid rgb(255 255 255 / 10%);
    border-radius: 13px;
  }

  .no-data-tip {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 80%;
    text-align: center;
    transform: translate(-50%, -50%);

    .tip-icon {
      color: rgb(255 255 255 / 60%);
      font-size: 24px;
      margin-bottom: 16px;

      :deep(.van-icon) {
        font-size: inherit;
      }
    }

    .tip-text {
      color: rgb(255 255 255 / 60%);
      font-size: 14px;
      line-height: 1.5;
    }
  }
}
</style>
