<template>
  <TheHeader />
  <div class="faq-content">
    <motion.div
      class="title"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.1 } }"
    >
      Frequently <span class="highlight">Asked Questions</span>
    </motion.div>
    <motion.div
      class="search-item"
      :initial="{ opacity: 0, y: 30 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.3 } }"
    >
      <SearchInput
        v-model="searchQuery"
        :list="searchList"
        class="input-con"
        placeholder="Write here"
      />
    </motion.div>
    <motion.div
      :initial="{ opacity: 0, y: 40 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.4 } }"
    >
      <FaqList
        v-if="!detailFaq.question || isMobile"
        v-model="detailFaq"
        :list="searchResults"
        :is-mobile="isMobile"
      />
      <FaqDetail v-else v-model="detailFaq" :list="searchResults" @changeFaq="detailFaq = {}" />
    </motion.div>
  </div>
  <TheFooter />
</template>

<script setup name="FAQMain">
import { ref, computed, onMounted, watch } from 'vue'
// import { useI18n } from 'vue-i18n'
import { motion } from 'motion-v'
import { useFaqListStore } from '@/stores/faq-list'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { useAuthStore } from '@/stores/auth-dialog'
import TheHeader from '@/components/layout/TheHeader.vue'
import TheFooter from '@/components/layout/TheFooter.vue'
import SearchInput from './SearchInput.vue'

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
const { faqListData, loading } = storeToRefs(faqListStore)
const isMobile = ref(false)

// 检测是否为移动端
const checkIsMobile = () => {
  const wasMobile = isMobile.value
  isMobile.value = window.innerWidth <= 768

  // 如果从桌面端切换到移动端，清空详情选择
  if (!wasMobile && isMobile.value && detailFaq.value.question) {
    // 不直接清空，而是保持选中状态，让移动端可以显示展开的详情
  }
}

// 监听窗口大小变化
window.addEventListener('resize', checkIsMobile)

const searchList = computed(() => {
  const data = Array.isArray(faqListData.value?.data) ? faqListData.value.data : []
  return data
    .map(item => (Array.isArray(item.list) ? item.list.map(item => item.question) : []))
    .flat()
})

// 计算搜索结果
const searchResults = computed(() => {
  const data = Array.isArray(faqListData.value?.data) ? faqListData.value.data : []
  if (!searchQuery.value) return [...data]

  const results = []
  data.forEach((section, sectionIndex) => {
    let list = []
    const sectionList = Array.isArray(section.list) ? section.list : []
    sectionList.forEach((item, itemIndex) => {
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
  checkIsMobile()
})

// 监听数据重置后自动恢复
watch([() => faqListData.value, loading], () => {
  const data = faqListData.value
  if ((!data || !Array.isArray(data.data) || data.data.length === 0) && !loading.value) {
    fetchFaqList()
  }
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

  // min-height: 100vh;

  // height: 100vh;
  min-height: 100dvh;
  padding: 1.8rem 0 1rem;
  background: $primary-color-background;

  // overscroll-behavior: none;

  font-family: Poppins;
  overflow: hidden auto;
  line-height: normal;

  * {
    font-family: Poppins;
  }

  // 平板响应式
  @media (width <= 1200px) {
    padding: 1.5rem 0 0.8rem;
  }

  // 手机响应式
  @media (width <= 768px) {
    padding: 1.2rem 0 0.6rem;
  }

  &::before {
    position: absolute;
    top: 0;
    left: 0;
    z-index: -1;
    width: 100%;
    height: 10.8rem;
    background: url('@/assets/images/faq/banner-background.webp') no-repeat center top;
    content: '';
    background-size: cover;
    opacity: 0.5;
  }

  .title {
    width: 8.5rem;
    margin: 0 auto;
    background: linear-gradient(90deg, #fff 0%, #c1d5ff 40.4%, #fff 74.77%);
    font-size: 0.6rem;
    font-weight: bold;
    font-weight: 600;
    text-align: center;
    margin-bottom: 0.32rem;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
    background-clip: text;
    -webkit-text-fill-color: transparent;

    .highlight {
      color: #a0bfff;
    }

    // 平板响应式
    @media (width <= 1200px) {
      font-size: 0.5rem;
      margin-bottom: 0.28rem;
    }

    // 手机响应式
    @media (width <= 768px) {
      width: auto;
      max-width: 90%;
      padding: 0 0.2rem;
      font-size: 0.4rem;
      margin-bottom: 0.24rem;
      line-height: 1.2;
      word-wrap: break-word;
      overflow-wrap: break-word;
    }

    // 超小屏幕响应式
    @media (width <= 375px) {
      max-width: 95%;
      padding: 0 0.15rem;
      font-size: 0.36rem;
    }
  }

  .search-item {
    position: relative;
    z-index: 99;
    width: 11.6rem;
    margin: 0 auto 1.04rem;

    :deep(.search-con) {
      height: 0.64rem;
      padding: 0 0.2rem;
      background: rgb(255 255 255 / 8%);
      border: 1px solid rgb(255 255 255 / 15%);
      border-radius: 0.12rem;
    }

    // 平板响应式
    @media (width <= 1200px) {
      width: 70%;
      margin: 0 auto 0.8rem;

      // max-width: 8rem;
    }

    // 手机响应式
    @media (width <= 768px) {
      width: 75%;
      margin: 0 auto 0.8rem;

      // max-width: 6rem;

      :deep(.search-con) {
        height: 0.5rem;
        padding: 0 0.15rem;
      }

      :deep(.icon-search) {
        font-size: 0.18rem;
      }
    }
  }
}
</style>
