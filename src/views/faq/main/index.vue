<template>
  <div class="faq-main" ref="keepScrollWrapper">
    <!-- <sub-page-layout :title="t('FAQ.TITLE')" :show-back="true"> -->
    <!-- <page-header-bar /> -->
    <!-- 头部标题 -->
    <div class="faq-header">
      <h1>{{ t('FAQ.TITLE') }}</h1>
      <div class="header-line" />
    </div>

    <!-- FAQ 内容 -->
    <div class="faq-content-container">
      <!-- 搜索框 -->
      <div class="search-box">
        <div class="search-input">
          <van-field
            v-model="searchQuery"
            :placeholder="t('FAQ.SEARCH_PLACEHOLDER')"
            class="custom-field"
            clearable
            @clear="handleSearch"
          />
        </div>
        <div class="search-btn" @click="handleSearch">
          <img src="@/assets/images/icon_search@2x.png" alt="search" />
        </div>
      </div>

      <!-- 搜索结果容器 -->
      <div
        v-if="searchQuery && searchResults.length > 0"
        class="search-results"
        v-pseudo-class:before="'gradient-border-1'"
      >
        <div class="search-title">{{ searchQuery }}</div>
        <div class="results-list">
          <div
            v-for="(item, index) in searchResults"
            :key="index"
            class="question-item"
            :class="{
              clicked: clickedQuestion.question === item.question
            }"
            @click="handleQuestionClick(item.sectionIndex, item.itemIndex, item.question)"
          >
            <div class="question-arrow" />
            <div class="question-text" v-html="highlightText(item.question)"></div>
          </div>
        </div>
      </div>
      <!-- 对话/工单按钮 -->
      <div class="btn-group">
        <div class="btn-item" @click="handleChatClick()">
          {{ t('FAQ.CHAT') }}
          <div v-if="faqCount.unReadCount" class="badge">{{ faqCount.unReadCount }}</div>
        </div>
        <div class="btn-item" @click="handleMessageClick()">
          {{ t('FAQ.MY_TICKET') }}
          <div v-if="faqCount.unTicketCount" class="badge">{{ faqCount.unTicketCount }}</div>
        </div>
      </div>

      <!-- FAQ 列表 -->
      <div class="faq-list" v-loading="faqLoading">
        <div
          v-for="(section, index) in faqSections"
          :key="index"
          v-pseudo-class:before="'gradient-border-1_2'"
          class="faq-section"
        >
          <!-- 分类标题 -->
          <div class="section-title">{{ section.faqType }}</div>

          <!-- 问题列表 -->
          <div class="question-list">
            <div
              v-for="(item, itemIndex) in section.list"
              :key="itemIndex"
              class="question-item"
              :class="{
                clicked: clickedQuestion.question === item.question
              }"
              @click="handleQuestionClick(index, itemIndex, item.question)"
            >
              <div class="question-arrow" />
              <div class="question-text" v-html="highlightText(item.question)"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 添加固定的跳转按钮 -->
    <!-- <div class="fixed-message-btn" v-touch @click="handleMessageClick">
      <span>{{ t('ME.PERSONAL_CENTER.MY_TICKETS.TITLE') }}</span>
    </div> -->
    <!-- </sub-page-layout> -->
  </div>
  <tab-bar />
</template>

<script setup name="FAQMain">
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import PageHeaderBar from '@/components/common/PageHeaderBar.vue'
import TabBar from '@/components/common/TabBar.vue'
import { ref, computed, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { useFaqListStore } from '@/stores/faq-list'
import { useKeepScroll } from '@/composables/useKeepScroll'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { useAuthStore } from '@/stores/auth-dialog'
const { checkIsLogin } = useAuthStore()

const { t } = useI18n()

defineOptions({
  name: 'FAQMain'
})

const faqListStore = useFaqListStore()
const { loading: faqLoading, countLoading } = storeToRefs(faqListStore)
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

// 统计数据
const faqCount = computed(() => faqListStore.faqCountData)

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

// 获取 FAQ 统计
const fetchFaqCount = async () => {
  try {
    await faqListStore.fetchFaqCountList()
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

// 处理对话按钮点击
const handleChatClick = () => {
  if (!checkIsLogin()) return
  router.push({
    name: ROUTES.CHAT
  })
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
  fetchFaqCount()
})

onActivated(() => {})
</script>

<style lang="scss" scoped>
.faq-main {
  height: 100%;
  background: $bg-dark-1;
  overflow: hidden auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: none;

  .faq-header {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 50px;
    text-align: center;

    h1 {
      z-index: 20;
      color: $text-white-0;
      font-family: $font-family-bold;
      font-size: 18px;
      line-height: 21px;
    }

    .header-line {
      position: absolute;
      bottom: -15px;
      left: 50%;
      z-index: 5;

      &::before {
        content: '';
        position: absolute;
        bottom: 10px;
        left: 50%;
        z-index: 10;
        width: 16px;
        height: 4px;
        background: $bg-white-0;
        border-radius: 2px;
        transform: translateX(-50%);
      }

      &::after {
        position: absolute;
        bottom: 0;
        left: 50%;
        z-index: 8;
        width: 100px;
        height: 200px;
        background: $bg-dark-1;
        content: '';
        border-radius: 50%;
        transform: translateX(-50%);
      }
    }
  }

  .faq-content-container {
    position: relative;
    z-index: 1;
    margin: 0 20px 25px;
    padding: 25px 10px 10px;
    min-height: calc(100% - var(--van-nav-bar-height) - 25px);
    background: linear-gradient(
      168deg,
      rgba(#eff8f8, 0.1) 0%,
      rgba(#fdf6ff, 0.1) 47%,
      rgba(#f2e1d4, 0.1) 98%
    );

    // background: url('@/assets/images/faq-background.png') 100% no-repeat;
    background-size: 100% 100%;
    border-radius: 12px;

    .search-box {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 12px;
      padding: 0;

      .search-input {
        flex: 1;

        :deep(.custom-field) {
          height: 40px;
          padding: 10px 16px;
          background: rgb(255 255 255 / 5%);
          border-radius: 10px;
          border: 1px solid rgb(255 255 255 / 65%);

          .van-field__value {
            line-height: 1;
          }

          .van-field__control {
            height: 100%;
            color: $text-white-0;

            &::placeholder {
              color: $text-gray-1;
            }
          }
        }
      }

      .search-btn {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 40px;
        height: 40px;
        background: rgb(255 255 255 / 5%);
        border-radius: 10px;
        border: 1px solid rgb(255 255 255 / 65%);
        cursor: pointer;

        img {
          width: 16px;
          height: 16px;
        }
      }
    }

    .btn-group {
      display: flex;
      gap: 10px;
      .btn-item {
        flex: 1;
        height: 40px;
        border-radius: 10px;
        background: $primary-color;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 14px;
        font-weight: 500;
        line-height: normal;
        color: $text-white-0;
        position: relative;
        .badge {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          opacity: 1;
          border: 0.5px solid $primary-color;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          position: absolute;
          top: 0;
          right: 0;
          font-size: 10px;
          font-weight: 500;
          color: $primary-color;
          transform: translate(50%, -50%);
        }
      }
    }

    .faq-list {
      margin-top: 24px;
      .faq-section {
        position: relative;
        margin-bottom: 20px;
        padding: 0 4px 4px;
        border-radius: 13px;
        font-family: $font-family-sf-ui-display;

        &:last-child {
          margin-bottom: 0;
        }

        .section-title {
          display: flex;
          align-items: center;
          height: 44px;
          color: $text-white-0;
          font-weight: bold;
          font-size: 18px;
          line-height: 22px;
          padding-left: 12px;
        }

        .question-list {
          max-height: 448px;
          overflow: hidden auto;
          -webkit-overflow-scrolling: touch;
          overscroll-behavior: none;

          .question-item {
            position: relative;
            display: flex;
            align-items: center;
            padding: 11px 16px 11px 27px;
            margin-bottom: 4px;
            cursor: pointer;
            transition: color 0.3s ease;
            background: rgba(255, 255, 255, 0.05);

            &.clicked,
            &:active {
              .question-text {
                color: $primary-color;
              }
            }

            .question-arrow {
              width: 6px;
              height: 6px;
              background-color: $primary-color;
              border-radius: 50%;
              position: absolute;
              left: 16px;
              top: 50%;
              transform: translateY(-50%);
            }

            .question-text {
              flex: 1;
              color: $text-white-0;
              font-size: 14px;
              line-height: 20px;

              :deep(.highlight) {
                color: $primary-color;
                font-weight: bold;
              }

              &.clicked,
              &:active {
                color: $primary-color;
              }
            }
          }
        }
      }
    }

    .search-results {
      //   background: #1c3c40;
      border-radius: 13px;
      margin-bottom: 20px;
      overflow: hidden;

      .search-title {
        padding: 12px 16px;
        color: $text-white-0;
        font-family: $font-family-bold;
        font-size: 18px;
        line-height: 22px;

        // border-bottom: 1px solid rgba($color: #fff, $alpha: 6%);
      }

      .results-list {
        display: flex;
        flex-direction: column;
        padding: 0 8px 16px;
        gap: 6px;

        .question-item {
          position: relative;
          display: flex;
          align-items: flex-start;
          min-height: 40px;
          padding: 12px 16px;
          cursor: pointer;
          transition: all 0.3s ease;
          background: rgb(255 255 255 / 5%);
          border-radius: 13px;

          &.clicked {
            background: rgb(255 255 255 / 10%);

            .question-text {
              color: $primary-color;
            }
          }

          .question-arrow {
            flex-shrink: 0;
            width: 6px;
            height: 6px;
            background: $primary-color;
            border-radius: 50%;
            margin-right: 8px;
            margin-top: 6px;
          }

          .question-text {
            flex: 1;
            color: $text-white-0;
            font-size: 14px;
            line-height: 19px;

            :deep(.highlight) {
              color: $primary-color;
              font-weight: bold;
            }

            &.clicked,
            &:active {
              color: $primary-color;
            }
          }

          &:not(:last-child)::after {
            position: absolute;
            right: 16px;
            bottom: 0;
            left: 16px;
            height: 1px;
            background: rgba($color: #fff, $alpha: 6%);
            content: '';
            transform: scaleY(0.5);
          }
        }
      }
    }
  }

  // 修改固定按钮样式
  .fixed-message-btn {
    position: fixed;
    top: 50%;
    right: 0;
    z-index: 100;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 70px;
    height: 40px;
    padding: 5px 8px;
    background: $primary-color;
    text-align: center;
    transform: translateY(-50%);
    border-radius: 18px 0 0 18px;
    cursor: pointer;
    box-shadow: -2px 0 8px rgb(0 0 0 / 20%);

    span {
      color: $text-white-0;
      font-family: $font-family-semibold;
      font-size: 13px;
      line-height: 14px;
    }
  }
}
</style>
