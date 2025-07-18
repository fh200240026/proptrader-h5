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
  background: #060818;
  color: #fff;
}

.page-container {
  margin: 0 auto;
  padding: 150px 20px 80px;
  max-width: 1200px;
}

.breadcrumb {
  display: flex;
  align-items: center;
  padding: 16px 20px;
  background-color: rgb(38 43 63 / 50%);
  border: 1px solid rgb(130 151 192 / 20%);
  border-radius: 12px;
  color: #8297c0;
  font-size: 14px;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 8px;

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
}

.content-card {
  padding: 40px;
  background: rgb(18 21 40 / 70%);
  border-radius: 16px;
  border: 1px solid rgb(130 151 192 / 20%);

  .title {
    color: #fff;
    font-size: 28px;
    font-weight: 700;
    margin-bottom: 24px;
  }

  .content {
    color: #a0bfff;
    font-size: 16px;
    line-height: 1.8;
    white-space: pre-wrap;

    :deep(a) {
      color: #a0bfff;
      text-decoration: underline;
    }
  }
}
</style>
