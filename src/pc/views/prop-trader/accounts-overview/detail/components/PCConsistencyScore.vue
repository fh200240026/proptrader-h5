<template>
  <div class="pc-consistency-score">
    <div class="card-header">
      <h3 class="title">{{ t('ACCOUNT_DETAIL.CONSISTENCY_SCORE.TITLE') }}</h3>
      <el-tooltip placement="left" effect="light" popper-class="consistency-tooltip">
        <template #content>
          <div class="markdown-content" v-html="renderedContent"></div>
        </template>
        <el-icon class="info-icon"><InfoFilled /></el-icon>
      </el-tooltip>
    </div>

    <div class="card-content">
      <div class="score-container">
        <div class="score-info">
          <!-- 进度条背景 -->
          <div class="progress-bar">
            <div class="segment low">0-30%</div>
            <div class="segment medium">30%-80%</div>
            <div class="segment high">80%-100%</div>
          </div>

          <!-- 垂直线 -->
          <div class="score-line" :style="{ left: `${scoreValue}%` }"></div>

          <!-- 当前得分指示器 -->
          <div class="score-indicator" :style="{ left: `${scoreValue}%` }">
            <span>{{ scoreValue }} %</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { InfoFilled } from '@element-plus/icons-vue'
import { SUPPORTED_LOCALES_MAP } from '@/constants/enums'
import MarkdownIt from 'markdown-it'

const { t, locale } = useI18n()

const props = defineProps({
  score: {
    type: [Number, String],
    default: 0
  }
})

// 确保分数在0-100之间
const scoreValue = computed(() => {
  const score = Number(props.score) || 0
  return Math.max(0, Math.min(100, score))
})

const md = new MarkdownIt({
  html: true,
  breaks: true,
  linkify: true,
  typographer: true
})

const markdownContent = ref('')

const renderedContent = computed(() => {
  return md.render(markdownContent.value)
})

// 根据当前语言计算 markdown 文件路径
const markdownPath = computed(() => {
  // 当前语言
  const currentLocale = locale.value

  // 使用映射表获取对应的语言代码，如果不存在则使用默认英文
  // const localeCode = SUPPORTED_LOCALES_MAP[currentLocale] || 'en-US'
  // return `/files/consistency-score_${localeCode}.md`
  return '/files/consistency-score.md'
})

// 加载 markdown 文件内容
const loadMarkdownContent = async () => {
  try {
    // 尝试加载当前语言的 markdown 文件
    let response = await fetch(markdownPath.value)

    // 如果当前语言的文件不存在，则回退到英文版本
    if (!response.ok) {
      response = await fetch('/files/consistency-score.md')
    }

    if (!response.ok) {
      throw new Error('Failed to load markdown content')
    }
    markdownContent.value = await response.text()
  } catch (error) {
    console.error('Error loading markdown content:', error)
    markdownContent.value = t('ACCOUNT_DETAIL.CONSISTENCY_SCORE.INFO_MESSAGE')
  }
}

onMounted(() => {
  loadMarkdownContent()
})

watch(locale, () => {
  loadMarkdownContent()
})
</script>

<style lang="scss" scoped>
.pc-consistency-score {
  width: 100%;

  .card-header {
    display: flex;

    // justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
    gap: 8px;

    .title {
      margin: 0;
      color: #fff;
      font-size: 18px;
      font-weight: 600;
    }

    .info-icon {
      color: #c0c4cc;
      font-size: 18px;
      cursor: pointer;
      transition: color 0.3s ease;

      &:hover {
        color: $primary-color;
      }
    }
  }

  .card-content {
    padding: 20px;
    border-radius: 0;
    background: $bg-dark-12;
    box-shadow: 0 2px 12px 0 rgb(0 0 0 / 10%);
  }

  .score-container {
    padding: 24px 0;
    background-color: $bg-dark-12;
  }

  .score-info {
    position: relative;

    .progress-bar {
      display: flex;
      width: 100%;
      height: 36px;
      overflow: hidden;

      .segment {
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 14px;
        font-weight: 600;

        &:first-child {
          border-top-left-radius: 0;
          border-bottom-left-radius: 0;
        }

        &:last-child {
          border-top-right-radius: 0;
          border-bottom-right-radius: 0;
        }

        &.low {
          width: 30%;
          background: #f17358;
          color: #fff;
        }

        &.medium {
          width: 50%;
          background: #f0bb48;
          color: #fff;
        }

        &.high {
          width: 20%;
          background: #4ccac2;
          color: #fff;
        }
      }
    }

    .score-line {
      position: absolute;
      top: 0;
      z-index: 2;
      width: 2px;
      height: 36px;
      background: $primary-color;
      transform: translateX(-50%);
    }

    .score-indicator {
      position: absolute;
      top: 44px;
      z-index: 3;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 32px;
      padding: 0 15px;
      background: $primary-color;
      border-radius: 0;
      transform: translateX(-50%);
      box-shadow: 0 2px 8px rgb(0 0 0 / 20%);

      &::after {
        content: '';
        position: absolute;
        bottom: 100%;
        left: 50%;
        border-width: 6px;
        border-style: solid;
        border-color: transparent transparent $primary-color;
        transform: translateX(-50%);
      }

      span {
        color: $text-white-0;
        font-size: 13px;
        font-weight: 600;
        line-height: 1;
      }
    }
  }
}
</style>

<style lang="scss">
.consistency-tooltip {
  .markdown-content {
    width: 500px;
    max-height: 500px;
    padding-right: 15px;
    color: #606266;
    font-size: 14px;
    text-align: left;
    overflow-y: auto;
    line-height: 1.5;
    -webkit-overflow-scrolling: touch;
    padding-bottom: 20px;

    h1,
    h2,
    h3,
    h4,
    h5,
    h6 {
      color: #303133;
      font-weight: bold;
    }

    h1 {
      margin: 12px 0 8px;
      font-size: 16px;
      line-height: 20px;
    }

    h2 {
      margin: 10px 0 8px;
      font-size: 15px;
      line-height: 18px;
    }

    h3 {
      margin: 8px 0 6px;
      font-size: 14.5px;
      line-height: 1.3;
    }

    h4,
    h5,
    h6 {
      margin: 8px 0 6px;
      font-size: 14px;
      line-height: 1.3;
    }

    p {
      margin: 8px 0;
    }

    ul,
    ol {
      margin: 8px 0;
      padding-left: 20px;
    }

    li {
      margin: 4px 0;
    }

    a {
      color: #409eff;
      text-decoration: none;

      &:hover {
        text-decoration: underline;
      }
    }

    code {
      padding: 2px 4px;
      background-color: rgb(0 0 0 / 5%);
      border-radius: 3px;
      font-family: monospace;
    }

    pre {
      margin: 12px 0;
      padding: 12px;
      background-color: rgb(0 0 0 / 5%);
      border-radius: 6px;
      overflow-x: auto;

      code {
        padding: 0;
        background: none;
      }
    }

    blockquote {
      margin: 12px 0;
      padding: 8px 16px;
      border-left: 4px solid #409eff;
      background-color: rgb(0 0 0 / 5%);
    }

    table {
      width: 100%;
      margin: 12px 0;
      border-collapse: collapse;

      th,
      td {
        padding: 8px;
        border: 1px solid rgb(0 0 0 / 10%);
      }

      th {
        background-color: rgb(0 0 0 / 5%);
      }
    }

    img {
      display: block;
      width: 100%;
      height: auto;
      margin: 12px 0;
      border-radius: 6px;
      cursor: pointer;
    }

    p:has(img) {
      margin: 16px 0;
      padding: 0;
    }
  }
}
</style>
