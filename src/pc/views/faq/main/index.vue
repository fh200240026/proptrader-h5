<template>
  <div class="faq-main">
    <HeaderItem />
    <div class="scroll-wrapper" ref="keepScrollWrapper">
      <div class="scroll-content">
        <div class="title">{{ t('FAQ.TITLE') }}</div>
        <div class="search-item">
          <SearchInput v-model="searchQuery" :list="searchList" class="input-con" />
        </div>
        <FaqList v-if="!detailFaq.question" v-model="detailFaq" :list="searchResults" />
        <FaqDetail v-else v-model="detailFaq" :list="searchResults" @changeFaq="detailFaq = {}" />
        <FooterItem style="margin-top: 82px" />
      </div>
    </div>
  </div>
</template>

<script setup name="FAQMain">
import { ref, computed, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useFaqListStore } from '@/stores/faq-list'
import { useKeepScroll } from '@/composables/useKeepScroll'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { useAuthStore } from '@/stores/auth-dialog'
import HeaderItem from '@/pc/components/common/Header.vue'
import FooterItem from '@/pc/components/common/Footer.vue'
import SearchInput from '@/pc/components/common/SearchInput.vue'
import FaqList from './FaqList.vue'
import FaqDetail from './FaqDetail.vue'
const { checkIsLogin } = useAuthStore()

const { t } = useI18n()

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

const { keepScrollWrapper } = useKeepScroll()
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
.faq-main {
  position: relative;
  height: 100%;

  .scroll-wrapper {
    position: absolute;
    z-index: 1;
    inset: 0;
    overflow: hidden auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: none;
    scroll-behavior: auto;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  .scroll-content {
    position: relative;
    z-index: 1;
    padding: 244px 0 0;
    background: linear-gradient(180deg, #003640 0%, #f2f2f2 57%);
    min-height: 100%;
    overscroll-behavior: none;
    font-family: $font-family-sf-ui-display;

    .title {
      color: #fff;
      font-size: 40px;
      font-weight: bold;
      text-align: center;
      line-height: 1.8;
      margin-bottom: 32px;
    }

    .search-item {
      width: 1232px;
      margin: 0 auto 104px;

      .input-con {
        height: 64px;
      }
    }
  }
}
</style>
