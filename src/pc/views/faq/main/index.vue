<template>
  <div class="faq-main">
    <HeaderItem />
    <div class="scroll-wrapper" ref="keepScrollWrapper">
      <div class="scroll-content">
        <div class="title">{{ t('FAQ.TITLE') }}</div>
        <FooterItem style="margin-top: 82px" />
      </div>
    </div>
  </div>
</template>

<script setup name="FAQMain">
import { ref, computed, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { useFaqListStore } from '@/stores/faq-list'
import { useKeepScroll } from '@/composables/useKeepScroll'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { useAuthStore } from '@/stores/auth-dialog'
import HeaderItem from '@/pc/components/common/Header.vue'
import FooterItem from '@/pc/components/common/Footer.vue'
const { checkIsLogin } = useAuthStore()

const { t } = useI18n()

defineOptions({
  name: 'FAQMain'
})

const faqListStore = useFaqListStore()
const { loading: faqLoading } = storeToRefs(faqListStore)
const { keepScrollWrapper } = useKeepScroll()
const router = useRouter()

const searchQuery = ref('')
const activeNames = ref({})

// 监听搜索输入框变动
watch(searchQuery, () => {
  // 重置点击状态
  clickedQuestion.value = {
    sectionIndex: null,
    itemIndex: null,
    question: null
  }
})

// 修改点击状态记录的结构
const clickedQuestion = ref({
  sectionIndex: null,
  itemIndex: null,
  question: null // 添加问题文本用于匹配
})

// 获取并过滤 FAQ 数据
const faqSections = computed(() => {
  const sections = faqListStore.faqListData.data || []
  // 初始化每个分类的 activeNames
  sections.forEach((_, index) => {
    if (!activeNames.value[index]) {
      activeNames.value[index] = []
    }
  })
  return sections
})

// 计算搜索结果
const searchResults = computed(() => {
  if (!searchQuery.value) return []

  const results = []
  faqListStore.faqListData.data?.forEach((section, sectionIndex) => {
    section.list.forEach((item, itemIndex) => {
      if (item.question.toLowerCase().includes(searchQuery.value.toLowerCase())) {
        results.push({
          ...item,
          sectionIndex,
          itemIndex
        })
      }
    })
  })
  return results
})

// 获取 FAQ 列表
const fetchFaqList = async () => {
  try {
    await faqListStore.fetchFaqList({
      question: searchQuery.value
    })
  } catch (error) {
    console.error('Error fetching FAQ list:', error)
  }
}

// 修改点击处理方法
const handleQuestionClick = (sectionIndex, itemIndex, question) => {
  clickedQuestion.value = {
    sectionIndex,
    itemIndex,
    question
  }
  // 保存当前问题详情
  const section = faqListStore.faqListData.data[sectionIndex]
  const item = section.list[itemIndex]
  faqListStore.saveCurrentQuestion(section, item)

  router.push({
    name: ROUTES.FAQ_DETAIL,
    params: {
      sectionIndex,
      itemIndex
    }
  })
}

// 处理搜索按钮点击
const handleSearch = () => {
  fetchFaqList()
}

// 高亮搜索关键词
const highlightText = text => {
  if (!searchQuery.value) return text
  const keyword = searchQuery.value.toLowerCase()
  const index = text.toLowerCase().indexOf(keyword)
  if (index === -1) return text

  const before = text.slice(0, index)
  const match = text.slice(index, index + keyword.length)
  const after = text.slice(index + keyword.length)

  return `${before}<span class="highlight">${match}</span>${after}`
}

// 处理消息按钮点击
const handleMessageClick = () => {
  if (!checkIsLogin()) return
  router.push({
    name: ROUTES.MY_TICKETS
  })
}

onMounted(() => {
  fetchFaqList()
})

onActivated(() => {})
</script>

<style lang="scss" scoped>
.faq-main {
  height: 100%;
  position: relative;

  .scroll-wrapper {
    position: absolute;
    z-index: 1;
    inset: 0;
    overflow: hidden auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: none;
    scroll-behavior: auto;
    padding-bottom: calc(env(safe-area-inset-bottom) + 45px);
    padding: 244px 0 0;
    background: linear-gradient(180deg, #003640 0%, #f2f2f2 57%);

    &::-webkit-scrollbar {
      display: none;
    }
  }

  .scroll-content {
    min-height: 100%;
    overscroll-behavior: none;
    position: relative;
    z-index: 1;
    font-family: $font-family-sf-ui-display;
    .title {
      text-align: center;
      color: #fff;
      font-size: 40px;
      line-height: 1.8;
      font-weight: bold;
    }
  }
}
</style>
