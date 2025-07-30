<template>
  <div class="faq-detail-page">
    <TheHeader />
    <div class="page-container">
      <!-- Breadcrumb Navigation -->
      <div class="breadcrumb">
        <span class="link" @click="router.push({ name: ROUTES.FAQ })">FAQ</span>
        <span class="separator">/</span>
        <span class="link" @click="router.back()">{{ faqData?.faqType }}</span>
        <span class="separator">/</span>
        <span class="current">{{ faqData?.question }}</span>
      </div>

      <!-- Content Area -->
      <div class="content-card">
        <h2 class="title">{{ faqData?.question }}</h2>
        <div class="content" v-html="faqData?.content"></div>
      </div>
    </div>
    <TheFooter />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ROUTES } from '@/constants/routes'
import { useFaqListStore } from '@/stores/faq-list'
import TheHeader from '@/components/layout/TheHeader.vue'
import TheFooter from '@/components/layout/TheFooter.vue'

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
.faq-detail-page {
  background: $primary-color-background;
  color: #fff;
}

.page-container {
  margin: 0 auto;
  padding: 1.5rem 0.2rem 0.8rem;
  max-width: 12rem;

  // 平板响应式
  @media (width <= 1200px) {
    padding: 1.2rem 0.15rem 0.6rem;
    max-width: 95%;
  }

  // 手机响应式
  @media (width <= 768px) {
    padding: 1rem 0.1rem 0.4rem;
    max-width: 100%;
  }
}

.breadcrumb {
  display: flex;
  align-items: center;
  padding: 0.16rem 0.2rem;
  background-color: rgb(38 43 63 / 50%);
  border: 1px solid rgb(130 151 192 / 20%);
  border-radius: 0.12rem;
  color: $primary-light-blue;
  font-size: 0.14rem;
  margin-bottom: 0.24rem;
  flex-wrap: wrap;
  gap: 0.08rem;

  .link {
    cursor: pointer;

    &:hover {
      color: #fff;
    }
  }

  .separator {
    color: #555e75;
  }

  .current {
    color: #fff;
    font-weight: 600;
  }

  // 平板响应式
  @media (width <= 1200px) {
    padding: 0.12rem 0.15rem;
    font-size: 0.12rem;
    margin-bottom: 0.2rem;
    gap: 0.06rem;
  }

  // 手机响应式
  @media (width <= 768px) {
    padding: 0.1rem 0.12rem;
    font-size: 0.11rem;
    margin-bottom: 0.16rem;
    gap: 0.04rem;

    .current {
      word-break: break-word;
      line-height: 1.4;
    }
  }
}

.content-card {
  padding: 0.4rem;
  background: rgb(18 21 40 / 70%);
  border-radius: 0.16rem;
  border: 1px solid rgb(130 151 192 / 20%);

  .title {
    color: #fff;
    font-size: 0.28rem;
    font-weight: 700;
    margin-bottom: 0.24rem;
    line-height: 1.3;
  }

  .content {
    color: #a0bfff;
    font-size: 0.16rem;
    line-height: 1.8;
    white-space: pre-wrap;

    :deep(a) {
      color: #a0bfff;
      text-decoration: underline;
    }
  }

  // 平板响应式
  @media (width <= 1200px) {
    padding: 0.3rem;

    .title {
      font-size: 0.24rem;
      margin-bottom: 0.2rem;
    }

    .content {
      font-size: 0.14rem;
      line-height: 1.7;
    }
  }

  // 手机响应式
  @media (width <= 768px) {
    padding: 0.2rem;

    .title {
      font-size: 0.2rem;
      margin-bottom: 0.16rem;
      line-height: 1.4;
    }

    .content {
      font-size: 0.12rem;
      line-height: 1.6;
    }
  }
}
</style>
