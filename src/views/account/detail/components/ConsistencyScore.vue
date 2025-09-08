<template>
  <div class="consistency-score" v-pseudo-class:before="'gradient-bg-header'">
    <div class="score-header">
      <h3 class="title">
        {{ t('ACCOUNT_DETAIL.CONSISTENCY_SCORE.TITLE') }}
      </h3>
      <img src="@/assets/images/icon_xiangqing@2x.png" class="info-icon" @click="handleInfoClick" />
    </div>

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
      <div class="score-indicator" :style="{ left: `${score}%` }">
        <span>{{ score }}%</span>
      </div>
    </div>
  </div>

  <markdown-info-dialog
    v-model="showInfoDialog"
    :title="t('ACCOUNT_DETAIL.CONSISTENCY_SCORE.TITLE')"
    :content="markdownContent"
  />
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import MarkdownInfoDialog from '@/components/common/MarkdownInfoDialog.vue'
import { SUPPORTED_LOCALES_MAP } from '@/constants/enums'

const { t, locale } = useI18n()

const props = defineProps({
  score: {
    type: [Number, String],
    default: 0
  }
})

const showInfoDialog = ref(false)
const markdownContent = ref('')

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
      // 如果英文版本也不存在，则使用原始文件
      response = await fetch('/files/consistency-score.md')
    }

    if (!response.ok) {
      throw new Error('Failed to load markdown content')
    }

    markdownContent.value = await response.text()
  } catch (error) {
    console.error('Error loading markdown content:', error)
  }
}

const handleInfoClick = () => {
  showInfoDialog.value = true
}

// 组件挂载时加载 markdown 内容
onMounted(() => {
  loadMarkdownContent()
})

// 当语言变化时重新加载 markdown 内容
watch(locale, () => {
  loadMarkdownContent()
})
</script>

<style lang="scss" scoped>
.consistency-score {
  width: 335px;
  height: 136px;
  padding: 20px 10px;
  background: rgb(255 255 255 / 6%);
  border-radius: 12px;

  .score-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 0 0 15px 6px;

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

  .score-info {
    position: relative;
    padding: 0 0 50px;

    .progress-bar {
      display: flex;
      width: 100%;
      height: 30px;
      overflow: hidden;
      gap: 4px;

      .segment {
        display: flex;
        justify-content: center;
        align-items: center;
        color: $text-white-0;
        font-size: 12px;
        border-radius: 7px;

        &.low {
          width: 30%;
          background: #f15b44;
        }

        &.medium {
          width: 50%;
          background: #c3dd59;
        }

        &.high {
          width: 20%;
          background: #21c9da;
        }
      }
    }

    .score-indicator {
      position: absolute;
      top: 30px;
      z-index: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 54px;
      height: 25px;
      background: url('@/assets/images/bg_baifenbi@2x.png') no-repeat center;
      background-size: 100% 100%;
      border-radius: 0;
      transform: translateX(-50%);

      span {
        display: inline-block;
        color: $text-black-0;
        font-family: $font-family-bold;
        font-size: 12px;
        vertical-align: middle;
        padding-top: 5px; // 微调垂直位置
      }

      &::after {
        display: none;
      }
    }
  }
}
</style>
