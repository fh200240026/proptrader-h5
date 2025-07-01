<template>
  <div class="faq-detail">
    <sub-page-layout :title="faqData?.question">
      <!-- 面包屑导航 -->
      <div class="breadcrumb">
        <span class="link" @click="router.push({ name: ROUTES.FAQ })">FAQ</span>
        <span class="separator">&lt;</span>
        <span class="link" @click="router.back()">{{ faqData?.faqType }}</span>
        <span class="separator">&lt;</span>
        <span class="current">{{ faqData?.question }}</span>
      </div>

      <!-- 内容区域 -->
      <div class="content-container">
        <div class="header-line" />
        <div class="content-card">
          <div class="content-wrapper" v-pseudo-class:before="'gradient-border-3_2'">
            <div class="caontent-scroll-container">
              <h2 class="title">{{ faqData?.question }}</h2>
              <div class="content" v-html="faqData?.content"></div>
            </div>
          </div>
        </div>
      </div>
    </sub-page-layout>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { useFaqListStore } from '@/stores/faq-list'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'

const route = useRoute()
const router = useRouter()
const faqListStore = useFaqListStore()
const faqData = ref(null)

// 获取 FAQ 详情数据
const getFaqDetail = () => {
  // 优先使用持久化的问题数据
  if (faqListStore.currentQuestion) {
    faqData.value = faqListStore.currentQuestion
    return
  }

  // 如果没有持久化数据，则从路由参数获取
  const { sectionIndex, itemIndex } = route.params
  const section = faqListStore.faqListData.data?.[sectionIndex]
  if (section && section.list[itemIndex]) {
    faqData.value = {
      ...section.list[itemIndex],
      faqType: section.faqType
    }
  }
}

onMounted(() => {
  getFaqDetail()
})
</script>

<style lang="scss" scoped>
.faq-detail {
  height: 100%;
}

.breadcrumb {
  position: relative;
  z-index: 200;
  display: flex;
  align-items: center;
  margin: 20px;
  padding: 12px 16px;
  background: $bg-dark-2;
  color: $text-white-0;
  font-size: 13px;
  min-height: 40px;
  gap: 8px;
  line-height: 15px;
  flex-wrap: wrap;
  border-radius: 13px;

  .link {
    color: $text-white-0;
    cursor: pointer;

    &:hover {
      color: $primary-color;
    }
  }

  .separator {
    color: $text-white-0;
  }

  .current {
    color: $text-white-0;
    font-family: $font-family-bold;
  }
}

.content-container {
  position: relative;
  z-index: 100;
  height: calc(100% - var(--van-nav-bar-height) - 75px);
  margin: 0 0 5px;
  padding: 0 20px;

  .header-line {
    position: absolute;
    top: 20px;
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

  .content-card {
    height: 100%;
    padding: 25px 10px;
    background: $bg-dark-4;
    border-radius: 20px;

    .content-wrapper {
      position: relative;
      height: 100%;
      margin: 10px 0 0;
      padding: 0 4px 16px;
    }

    .caontent-scroll-container {
      position: absolute;
      inset: 0;
      padding: 10px 4px 16px;
      border-radius: 24px;
      overflow: hidden auto;
      -webkit-overflow-scrolling: touch;
      overscroll-behavior: none;
    }

    .title {
      margin: 0 -4px;
      padding: 10px 20px;
      color: $text-white-0;
      font-family: $font-family-bold;
      font-size: 20px;
      line-height: 28px;
    }

    .content {
      padding: 10px 16px;
      background: rgb(255 255 255 / 5%);
      color: $text-white-0;
      font-size: 14px;
      border-radius: 13px;
      line-height: 20px;
      white-space: pre-wrap;

      a {
        color: $primary-color;
        text-decoration: underline;
      }
    }
  }
}
</style>
