<template>
  <div class="faq-main" ref="keepScrollWrapper">
    <sub-page-layout :title="t('FAQ.TITLE')" :show-back="true">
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

        <!-- FAQ 列表 -->
        <div class="faq-list" v-loading="faqLoading">
          <div v-for="(section, index) in faqSections" :key="index" class="faq-section">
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
      <div class="fixed-message-btn" v-touch @click="handleMessageClick">
        <span>{{ t('ME.PERSONAL_CENTER.MY_TICKETS.TITLE') }}</span>
      </div>
    </sub-page-layout>
  </div>
</template>

<script setup name="FAQMain">
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import PageHeaderBar from '@/components/common/PageHeaderBar.vue'
import { ref, computed, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { useFaqListStore } from '@/stores/faq-list'
import { useKeepScroll } from '@/composables/useKeepScroll'
import { useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'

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
  router.push({
    name: ROUTES.MY_TICKETS
  })
}

onMounted(() => {
  console.log('onMounted: ', 111)
  fetchFaqList()
})

onActivated(() => {
  console.log('onActivated: ', 222)
})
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
    background: $bg-dark-4;

    // background: url('@/assets/images/faq-background.png') 100% no-repeat;
    background-size: 100% 100%;
    border-radius: 30px;

    .search-box {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 20px;
      padding: 0;

      .search-input {
        flex: 1;

        :deep(.custom-field) {
          height: 40px;
          padding: 10px 16px;
          background: rgb(255 255 255 / 5%);
          border-radius: 15px;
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
        border-radius: 15px;
        border: 1px solid rgb(255 255 255 / 65%);
        cursor: pointer;

        img {
          width: 24px;
          height: 24px;
        }
      }
    }

    .faq-list {
      .faq-section {
        position: relative;
        height: 429px;
        margin-bottom: 25px;
        padding: 0 16px 16px;
        background: url('@/assets/images/bg_rules@2x.png') no-repeat center center;
        background-size: 100% 100%;

        &:last-child {
          margin-bottom: 0;
        }

        .section-title {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 44px;

          //   margin-bottom: 15px;
          color: $primary-color;
          font-family: $font-family-bold;
          font-size: 18px;
          line-height: 22px;
        }

        .question-list {
          height: calc(100% - 44px);
          overflow: hidden auto;
          -webkit-overflow-scrolling: touch;
          overscroll-behavior: none;

          .question-item {
            position: relative;
            display: flex;
            align-items: flex-start;
            padding: 16px 10px;
            cursor: pointer;
            transition: color 0.3s ease;

            &.clicked,
            &:active {
              .question-text {
                color: $primary-color;
              }
            }

            // border-bottom: 1px solid rgb($bg-dark-1, 10%);

            &:not(:last-child)::after {
              position: absolute;
              bottom: 0;
              left: 50%;
              width: 275px;
              height: 1px;
              background: #fcb560;
              content: '';
              transform: translateX(-50%) scaleY(0.5);
            }

            // &:last-child {
            //   border-bottom: none;
            // }

            .question-arrow {
              width: 14px;
              height: 14px;
              margin-right: 5px;
              margin-top: 2px;
              background: url('@/assets/images/icon_buzhou@2x.png') no-repeat center center;
              background-size: contain;
            }

            .question-text {
              flex: 1;
              color: $text-black-1;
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
      border-radius: 20px;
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
