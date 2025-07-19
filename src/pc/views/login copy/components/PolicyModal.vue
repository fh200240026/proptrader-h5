<template>
  <el-dialog
    v-model="show"
    width="900px"
    append-to-body
    class="pc-policy-dialog"
    :align-center="true"
    :title="$t('PRIVACY_POLICY.TITLE')"
  >
    <div class="privacy-policy-content" v-html="renderedContent"></div>
    <template #footer></template>
  </el-dialog>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue'
import MarkdownIt from 'markdown-it'
import { showToast } from 'vant'
import { useI18n } from 'vue-i18n'
import { SUPPORTED_LOCALES_MAP } from '@/constants/enums'

const props = defineProps({
  open: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:open'])
const show = computed({
  get() {
    return props.open
  },
  set(val) {
    emit('update:open', val)
  }
})

const { t, locale } = useI18n()

const md = new MarkdownIt({
  html: true,
  breaks: true,
  linkify: true,
  typographer: true
})

const renderedContent = ref('')

// 根据当前语言计算隐私政策文件路径
const privacyPolicyPath = computed(() => {
  // 当前语言
  const currentLocale = locale.value
  console.log('currentLocale: ', currentLocale)

  // 使用映射表获取对应的语言代码，如果不存在则使用默认英文
  const localeCode = SUPPORTED_LOCALES_MAP[currentLocale] || 'en-US'
  return `/files/privacy-policy_${localeCode}.md`
})

// 加载 markdown 文件内容
const loadMarkdownContent = async () => {
  try {
    // 首先尝试加载特定语言版本
    let response = await fetch(privacyPolicyPath.value)

    // 如果特定语言版本不存在，回退到英文版
    if (!response.ok) {
      response = await fetch('/files/privacy-policy.md')
    }

    if (!response.ok) {
      throw new Error(t('PRIVACY_POLICY.CONTENT.LOADING_ERROR'))
    }

    const content = await response.text()
    renderedContent.value = md.render(content)
  } catch (error) {
    console.error('Error loading markdown content:', error)
    showToast(error.message)
  }
}

// 当语言变化时重新加载内容
watch(
  () => locale.value,
  () => {
    loadMarkdownContent()
  }
)

// 组件挂载时加载 markdown 内容
onMounted(() => {
  loadMarkdownContent()
})
</script>

<style lang="scss">
.pc-policy-dialog {
  background-color: #0d1b36 !important;
  .el-dialog__title {
    color: $text-white-0;
  }
}
</style>

<style lang="scss" scoped>
.privacy-policy-content {
  padding: 0 20px;
  color: $text-white-0;
  font-family: $font-family-normal;
  font-size: 14px;
  line-height: 1.6;
  letter-spacing: 0.3px;

  :deep(h1) {
    margin: 0 0 32px;
    color: $text-white-0;
    font-family: $font-family-black;
    font-size: 28px;
    text-align: center;
    line-height: 1.4;
  }

  :deep(h2) {
    margin: 40px 0 20px;
    color: $text-white-0;
    font-family: $font-family-bold;
    font-size: 22px;
    line-height: 1.4;
  }

  :deep(h3) {
    margin: 32px 0 16px;
    color: $text-white-0;
    font-family: $font-family-semibold;
    font-size: 18px;
    line-height: 1.4;
  }

  :deep(h4) {
    margin: 24px 0 12px;
    color: $text-white-0;
    font-family: $font-family-semibold;
    font-size: 16px;
    line-height: 1.4;
  }

  :deep(p) {
    margin: 16px 0 24px;
    color: rgb(255 255 255 / 85%);
    line-height: 1.3;
    font-family: $font-family-normal;

    + p {
      margin-top: -8px;
    }
  }

  :deep(ul),
  :deep(ol) {
    margin: 16px 0 24px;
    padding-left: 20px;
    color: rgb(255 255 255 / 85%);
    font-family: $font-family-normal;
    list-style-position: outside;

    li {
      margin: 12px 0;
      line-height: 1.3;

      + li {
        margin-top: 10px;
      }
    }
  }

  :deep(ul) {
    list-style-type: disc;
  }

  :deep(ol) {
    list-style-type: decimal;

    li {
      list-style-type: decimal;
    }
  }

  :deep(strong) {
    color: $text-white-0;
    font-family: $font-family-bold;
  }

  :deep(a) {
    color: $primary-color;
    text-decoration: none;
    transition: opacity 0.2s;
    font-family: $font-family-normal;

    &:hover {
      opacity: 0.8;
    }
  }

  :deep(blockquote) {
    margin: 24px 0;
    padding: 16px 24px;
    background: rgb(255 255 255 / 5%);
    border-left: 4px solid $primary-color;
    border-radius: 0 8px 8px 0;

    p {
      margin: 0;
      font-style: italic;
      font-family: $font-family-normal;
    }
  }

  :deep(table) {
    width: 100%;
    margin: 24px 0;
    border-collapse: collapse;
    font-family: $font-family-normal;

    th,
    td {
      padding: 12px 16px;
      border: 1px solid rgb(255 255 255 / 10%);
      text-align: left;
    }

    th {
      background: rgb(255 255 255 / 5%);
      font-family: $font-family-semibold;
    }

    tr:hover {
      background: rgb(255 255 255 / 2%);
    }
  }

  // 滚动条样式
  :deep(*::-webkit-scrollbar) {
    width: 6px;
    height: 6px;
  }

  :deep(*::-webkit-scrollbar-track) {
    background: rgb(255 255 255 / 5%);
    border-radius: 3px;
  }

  :deep(*::-webkit-scrollbar-thumb) {
    background: rgb(255 255 255 / 20%);
    border-radius: 3px;

    &:hover {
      background: rgb(255 255 255 / 30%);
    }
  }
}
</style>
