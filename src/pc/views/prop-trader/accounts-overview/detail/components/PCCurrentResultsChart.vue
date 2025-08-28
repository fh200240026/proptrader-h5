<template>
  <div class="pc-current-results-chart">
    <div class="card-header">
      <h3 class="title">{{ t('ACCOUNT_DETAIL.CURRENT_RESULTS_CHART.TITLE') }}</h3>
      <a class="terms-link" href="#" @click.prevent="handleGoTerms">Terms Of Use</a>
    </div>
    <div class="chart-wrapper">
      <div class="chart-container-wrapper">
        <div v-show="hasData" class="chart-container" ref="chartRef"></div>
      </div>
      <div v-show="!hasData" class="no-data-tip-wrapper">
        <div class="no-data-tip">
          <el-icon class="tip-icon"><WarningFilled /></el-icon>
          <div class="tip-text">
            {{ t('ACCOUNT_DETAIL.CURRENT_RESULTS_CHART.NO_DATA_MESSAGE') }}
          </div>
        </div>
      </div>
    </div>
    <PdfPreviewDialog
      v-model:visible="showPdfDialog"
      :pdf-url="currentPdfUrl"
      :title="currentPdfTitle"
      :confirm-text="t('ADD_CHALLENGE.I_UNDERSTAND')"
      @close="showPdfDialog = false"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, computed, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { WarningFilled } from '@element-plus/icons-vue'
import { use } from 'echarts/core'
import { LineChart } from 'echarts/charts'
import PdfPreviewDialog from '@/pc/components/common/PdfPreviewDialog.vue'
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
  },
  challengeType: {
    type: Number,
    default: 0
  }
})

const chartRef = ref(null)
let chart = null
let resizeObserver = null

const hasData = computed(() => {
  return props.results?.currentResults?.length > 0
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

// 添加测试数据扩充函数（仅用于开发环境）
const expandTestData = (originalData = [], repeatTimes = 3) => {
  if (!originalData?.length || !USE_TEST_DATA) return originalData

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
  if (!chartRef.value) return

  try {
    // 销毁旧的实例
    if (chart) {
      chart.dispose()
      chart = null
    }

    // 创建新的实例
    chart = echarts.init(chartRef.value, null, {
      renderer: 'canvas',
      devicePixelRatio: window.devicePixelRatio
    })
    updateChart()
  } catch (error) {
    console.error('Failed to initialize chart:', error)
  }
}

// 更新图表数据
const updateChart = () => {
  if (!chart || !hasData.value) return

  try {
    // 根据USE_TEST_DATA决定使用哪种数据
    const chartData = USE_TEST_DATA
      ? expandTestData(props.results?.currentResults, 5)
      : props.results?.currentResults

    const option = {
      grid: {
        top: 20,
        right: 40,
        bottom: 40,
        left: 60,
        containLabel: false
      },
      tooltip: {
        trigger: 'axis',
        backgroundColor: '#fff',
        borderColor: '#ebeef5',
        borderWidth: 1,
        padding: [8, 12],
        textStyle: {
          color: '#303133',
          fontSize: 12,
          lineHeight: 20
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
          lineStyle: {
            color: '#dcdfe6'
          }
        },
        axisTick: {
          show: true,
          alignWithLabel: true,
          lineStyle: {
            color: '#dcdfe6'
          }
        },
        axisLabel: {
          show: true,
          color: '#606266',
          fontSize: 12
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
            color: '#dcdfe6'
          }
        },
        axisTick: {
          show: true,
          lineStyle: {
            color: '#dcdfe6'
          }
        },
        axisLabel: {
          color: '#606266',
          fontSize: 12,
          formatter: value => `$${value}`
        },
        splitLine: {
          show: true,
          lineStyle: {
            color: '#ebeef5',
            opacity: 1,
            type: 'dashed'
          }
        }
      },
      series: [
        {
          name: 'Profit Target',
          type: 'line',
          data: chartData.map(() => props.results?.profitTarget) || [],
          smooth: true,
          symbol: 'none',
          lineStyle: {
            color: '#67C23A',
            width: 1.5,
            type: 'dashed'
          },
          z: 2
        },
        {
          name: 'Balance',
          type: 'line',
          data:
            chartData.map(item => (USE_TEST_DATA ? getTestBalance(item.balance) : item.balance)) ||
            [],
          smooth: true,
          symbol: 'circle',
          showSymbol: false,
          symbolSize: 6,
          lineStyle: {
            color: '#409EFF',
            width: 2
          },
          emphasis: {
            lineStyle: {
              width: 3
            }
          },
          z: 3
        },
        {
          name: 'Max Loss',
          type: 'line',
          data: chartData.map(() => props.results?.maxLoss) || [],
          smooth: true,
          symbol: 'none',
          lineStyle: {
            color: '#F56C6C',
            width: 1.5,
            type: 'dashed'
          },
          z: 1
        }
      ],
      dataZoom: [
        {
          type: 'inside',
          xAxisIndex: 0,
          start: 0,
          end: 100,
          zoomOnMouseWheel: true,
          moveOnMouseWheel: true
        },
        {
          type: 'slider',
          xAxisIndex: 0,
          height: 20,
          bottom: 10,
          start: 0,
          end: 100,
          borderColor: '#dcdfe6',
          fillerColor: 'rgb(64 158 255 / 20%)',
          handleStyle: {
            color: '#409EFF'
          },
          textStyle: {
            color: '#606266'
          }
        },
        {
          type: 'inside',
          yAxisIndex: 0,
          start: 0,
          end: 100,
          zoomOnMouseWheel: true,
          moveOnMouseWheel: true
        }
      ]
    }

    chart.setOption(option, true)
  } catch (error) {
    console.error('Failed to update chart:', error)
  }
}

// 监听数据变化
watch(
  () => props.results,
  newVal => {
    if (hasData.value) {
      nextTick(() => {
        try {
          if (!chart && chartRef.value) {
            initChart()
          } else if (chart) {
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

// 打开pdf
const showPdfDialog = ref(false)
const currentPdfUrl = ref('')
const currentPdfTitle = ref('')
const challengeTypePdfMap = {
  0: '/Vprop Trader 2-Step Account PTC (Updated 18082025).pdf',
  1: '/Vprop Trader 1-Step Account PTC (Updated 18082025).pdf',
  3: '/Vprop Trader Instant Account PTC (Updated 14082025).pdf',
  4: '/Vprop Trader Climber Account PTC (Updated 14082025).pdf'
}
const handleGoTerms = () => {
  const pdfFileName =
    challengeTypePdfMap[props.challengeType] ||
    '/VProp Trader Terms and Conditions (Updated 21072025).pdf'
  currentPdfUrl.value = pdfFileName
  currentPdfTitle.value = t('HOME.TERMS.TERMS_OF_USE')
  showPdfDialog.value = true
}

onMounted(() => {
  // 使用 ResizeObserver 监听容器尺寸变化
  resizeObserver = new ResizeObserver(entries => {
    const entry = entries[0]
    if (entry && entry.contentRect.width > 0 && entry.contentRect.height > 0) {
      if (hasData.value) {
        if (!chart) {
          initChart()
        } else {
          chart.resize()
        }
      }
    }
  })

  if (chartRef.value) {
    resizeObserver.observe(chartRef.value)
  }

  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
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
.pc-current-results-chart {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;

  .card-header {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    margin-bottom: 8px;
    gap: 10px;

    .title {
      margin: 0;
      color: #fff;
      font-size: 18px;
      font-weight: 600;
    }

    .terms-link {
      color: #3b76ec;
      font-size: 0.12rem;
      font-style: normal;
      font-weight: 400;
      line-height: normal;
      text-decoration-line: underline;
      text-decoration-style: solid;
      text-decoration-skip-ink: auto;
      text-decoration-thickness: auto;
      text-underline-offset: auto;
      text-underline-position: from-font;
      text-transform: capitalize;
      text-decoration: underline;
    }
  }

  .chart-wrapper {
    position: relative;
    flex: 1;
    width: 100%;
    height: 100%;
    min-height: 360px;
    padding: 20px;
    background: $bg-dark-13;
    box-shadow: 0 2px 12px 0 rgb(0 0 0 / 10%);
    box-sizing: border-box;
    border-radius: 0;
  }

  .chart-container-wrapper {
    position: absolute;
    inset: 20px;
  }

  .chart-container {
    width: 100%;
    height: 100%;
    user-select: none;
    touch-action: none;
  }

  .no-data-tip-wrapper {
    position: absolute;
    top: 0;
    left: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 100%;
    background: $bg-dark-12;
    border: 1px solid $bg-dark-13;
    border-radius: 0;
  }

  .no-data-tip {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 80%;
    padding: 24px;
    text-align: center;

    .tip-icon {
      margin-bottom: 16px;
      color: #c0c4cc;
      font-size: 32px;
    }

    .tip-text {
      color: #909399;
      font-size: 16px;
      line-height: 1.5;
    }
  }
}
</style>
