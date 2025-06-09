<template>
  <div class="pc-consistency-score">
    <div class="card-header">
      <h3 class="title">{{ t('ACCOUNT_DETAIL.CONSISTENCY_SCORE.TITLE') }}</h3>
      <el-button
        size="small"
        type="primary"
        plain
        icon="QuestionFilled"
        @click="handleInfoClick"
      ></el-button>
    </div>

    <div class="score-container">
      <div class="score-info">
        <!-- 进度条背景 -->
        <div class="progress-bar">
          <div class="segment low">{{ t('ACCOUNT_DETAIL.CONSISTENCY_SCORE.SEGMENTS.LOW') }}</div>
          <div class="segment medium">
            {{ t('ACCOUNT_DETAIL.CONSISTENCY_SCORE.SEGMENTS.MEDIUM') }}
          </div>
          <div class="segment high">{{ t('ACCOUNT_DETAIL.CONSISTENCY_SCORE.SEGMENTS.HIGH') }}</div>
        </div>

        <!-- 当前得分指示器 -->
        <div class="score-indicator" :style="{ left: `${scoreValue}%` }">
          <span>{{ scoreValue }}%</span>
        </div>
      </div>
    </div>
  </div>

  <el-dialog
    v-model="showInfoDialog"
    :title="t('ACCOUNT_DETAIL.CONSISTENCY_SCORE.TITLE')"
    width="550px"
    destroy-on-close
  >
    <div class="markdown-content" v-loading="markdownLoading" v-html="markdownHtml"></div>
  </el-dialog>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { SUPPORTED_LOCALES_MAP } from '@/constants/enums'
import { ElMessage } from 'element-plus'
import { QuestionFilled } from '@element-plus/icons-vue'
// import { marked } from 'marked'

const { t, locale } = useI18n()

const props = defineProps({
  score: {
    type: [Number, String],
    default: 0
  }
})

const showInfoDialog = ref(false)
const markdownContent = ref('')
const markdownLoading = ref(false)
const markdownHtml = computed(() => {
  try {
    // return marked(markdownContent.value)
    return markdownContent.value
  } catch (error) {
    console.error('Error parsing markdown:', error)
    return markdownContent.value
  }
})

// 确保分数在0-100之间
const scoreValue = computed(() => {
  const score = Number(props.score) || 0
  return Math.max(0, Math.min(100, score))
})

// 根据当前语言计算 markdown 文件路径
const markdownPath = computed(() => {
  // 当前语言
  const currentLocale = locale.value

  // 使用映射表获取对应的语言代码，如果不存在则使用默认英文
  const localeCode = SUPPORTED_LOCALES_MAP[currentLocale] || 'en-US'
  return `/files/consistency-score_${localeCode}.md`
})

// 加载 markdown 文件内容
const loadMarkdownContent = async () => {
  try {
    markdownLoading.value = true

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
    ElMessage.error(t('COMMON.LOAD_FAILED'))
    markdownContent.value = t('ACCOUNT_DETAIL.CONSISTENCY_SCORE.INFO_MESSAGE')
  } finally {
    markdownLoading.value = false
  }
}

const handleInfoClick = () => {
  showInfoDialog.value = true
  loadMarkdownContent()
}

// 当语言变化时重新加载 markdown 内容
watch(locale, () => {
  if (showInfoDialog.value) {
    loadMarkdownContent()
  }
})
</script>

<style lang="scss" scoped>
.pc-consistency-score {
  width: 100%;
  padding: 20px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 2px 12px 0 rgb(0 0 0 / 10%);

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;

    .title {
      margin: 0;
      color: #303133;
      font-size: 18px;
      font-weight: 600;
    }
  }

  .score-container {
    padding: 16px;
    border: 1px solid #ebeef5;
    border-radius: 8px;
    background-color: #fff;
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
          border-top-left-radius: 8px;
          border-bottom-left-radius: 8px;
        }

        &:last-child {
          border-top-right-radius: 8px;
          border-bottom-right-radius: 8px;
        }

        &.low {
          width: 30%;
          background: #f15b44;
          color: #fff;
        }

        &.medium {
          width: 50%;
          background: #c3dd59;
          color: #303133;
        }

        &.high {
          width: 20%;
          background: #21c9da;
          color: #fff;
        }
      }
    }

    .score-indicator {
      position: absolute;
      top: 32px;
      z-index: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 40px;
      height: 24px;
      background: $primary-color;
      border-radius: 4px;
      transform: translateX(-50%) translateY(-50%);
      box-shadow: 0 2px 8px rgb(0 0 0 / 20%);

      &::after {
        content: '';
        position: absolute;
        top: 100%;
        left: 50%;
        border-width: 6px;
        border-style: solid;
        border-color: $primary-color transparent transparent transparent;
        transform: translateX(-50%);
      }

      span {
        color: $text-white-0;
        font-size: 12px;
        font-weight: 600;
      }
    }
  }
}

.markdown-content {
  max-height: 500px;
  padding: 16px;
  overflow-y: auto;
  font-size: 14px;
  line-height: 1.6;

  :deep(h1),
  :deep(h2),
  :deep(h3) {
    margin-top: 1.5em;
    margin-bottom: 0.5em;
  }

  :deep(p) {
    margin-bottom: 1em;
  }

  :deep(ul),
  :deep(ol) {
    padding-left: 20px;
    margin-bottom: 1em;
  }
}
</style>
