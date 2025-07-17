<template>
  <TheHeader />
  <div class="faq-content">
    <div class="title">Frequently <span class="highlight">Asked Questions</span></div>
    <div class="search-item">
      <SearchInput
        v-model="searchQuery"
        :list="searchList"
        class="input-con"
        placeholder="Write here"
      />
    </div>
    <FaqList v-if="!detailFaq.question" v-model="detailFaq" :list="searchResults" />
    <FaqDetail v-else v-model="detailFaq" :list="searchResults" @changeFaq="detailFaq = {}" />
  </div>
  <TheFooter />
</template>

<script setup name="FAQMain">
import { ref, computed, onMounted, watch } from 'vue'
// import { useI18n } from 'vue-i18n'
import { useFaqListStore } from '@/stores/faq-list'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { useAuthStore } from '@/stores/auth-dialog'
import TheHeader from '@/components/layout/TheHeader.vue'
import TheFooter from '@/components/layout/TheFooter.vue'
import SearchInput from '@/pc/components/common/SearchInput.vue'
import FaqList from './FaqList.vue'
import FaqDetail from './FaqDetail.vue'
const { checkIsLogin } = useAuthStore()

// const { t } = useI18n()

defineOptions({
  name: 'FAQMain'
})

const detailFaq = ref({})
const searchQuery = ref('')
const faqListStore = useFaqListStore()

const searchList = computed(() => {
  return faqListStore.faqListData.data.map(item => item.list.map(item => item.question)).flat()
})

// 计算搜索结果
const searchResults = computed(() => {
  if (!searchQuery.value) return [...faqListStore.faqListData.data]

  const results = []
  faqListStore.faqListData.data?.forEach((section, sectionIndex) => {
    let list = []
    section.list.forEach((item, itemIndex) => {
      if (item.question.toLowerCase().includes(searchQuery.value.toLowerCase())) {
        list.push({
          ...item,
          sectionIndex,
          itemIndex
        })
      }
    })
    if (list.length > 0) {
      results.push({
        ...section,
        sectionIndex,
        list
      })
    }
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

onMounted(() => {
  fetchFaqList()
})

const router = useRouter()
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

onActivated(() => {})
</script>

<style lang="scss" scoped>
.faq-content {
  position: relative;
  z-index: 1;
  padding: 180px 0 100px;
  background: #060818;
  min-height: 100vh;
  overscroll-behavior: none;
  font-family: $font-family-sf-ui-display;

  &::before {
    position: absolute;
    top: 0;
    left: 0;
    z-index: -1;
    width: 100%;
    height: 5.4rem;
    background: url('@/assets/images/faq/banner-background.webp') no-repeat center top;
    content: '';
    background-size: cover;
    opacity: 0.5;
  }

  .title {
    background: linear-gradient(90deg, #fff -1.43%, #93b7ff 52.79%, #fff 100%);
    color: #fff;
    font-family: Poppins;
    font-size: 60px;
    font-weight: bold;
    font-weight: 600;
    text-align: center;
    margin-bottom: 32px;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
    background-clip: text;
    -webkit-text-fill-color: transparent;

    .highlight {
      color: #a0bfff;
    }
  }

  .search-item {
    width: 1232px;
    margin: 0 auto 104px;

    :deep(.search-input-wrapper) {
      height: 64px;
      background-color: rgb(38 43 63 / 50%);
      border: 1px solid rgb(130 151 192 / 30%);
      border-radius: 12px;
      padding: 0 20px;
    }

    :deep(input) {
      color: #fff;

      &::placeholder {
        color: #8297c0;
      }
    }

    :deep(.icon-search) {
      color: #8297c0;
      font-size: 24px;
    }
  }
}
</style>
