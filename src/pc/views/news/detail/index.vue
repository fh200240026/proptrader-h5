<template>
  <div class="news-detail-page-wrapper">
    <TheHeader />
    <div v-if="newsDetail?.newsReleaseId" class="news-detail-container">
      <aside class="toc-sidebar">
        <nav>
          <ul>
            <li
              v-for="item in newsReleaseTitleList || []"
              :key="item.newsReleaseId"
              class="toc-item"
              :class="{ active: String(item.newsReleaseId) === String(route.params.id) }"
              @click="switchNews(item.newsReleaseId)"
            >
              <a>{{ item.title }}</a>
            </li>
          </ul>
        </nav>
      </aside>
      <main class="content-area">
        <article class="news-article">
          <header class="article-header">
            <div class="meta-info">
              <span>{{ formattedDate }}</span>
              <span v-if="newsDetail.author" class="author">By {{ newsDetail.author }}</span>
            </div>
            <h1 class="article-title">{{ newsDetail.title }}</h1>
          </header>
          <div class="article-body">
            <div class="article-content" v-html="newsDetail.content" />
          </div>
        </article>
      </main>
    </div>
    <div v-else-if="loading" class="loading-container">
      <p>Loading...</p>
    </div>
    <div v-else class="not-found-container">
      <p>News article not found.</p>
    </div>
    <TheFooter />
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useNewsReleaseDetailStore } from '@/stores/news-release-detail'
import { useNewsReleaseTitleListStore } from '@/stores/news-release-title-list'
import { storeToRefs } from 'pinia'
import { _formatDateStr } from '@/utils'
import { ROUTES } from '@/constants/routes'
import TheHeader from '@/components/layout/TheHeader.vue'
import TheFooter from '@/components/layout/TheFooter.vue'

defineOptions({
  name: 'NewsDetail'
})

const route = useRoute()
const router = useRouter()
const newsDetailStore = useNewsReleaseDetailStore()
const newsListStore = useNewsReleaseTitleListStore()
const { newsDetail, loading } = storeToRefs(newsDetailStore)
const { newsReleaseTitleList } = storeToRefs(newsListStore)

const fetchNewsDetail = async () => {
  const newsId = route.params.id
  if (!newsId) return

  try {
    await newsDetailStore.fetchNewsReleaseDetail({
      variable: '1',
      newsReleaseId: newsId
    })
  } catch (error) {
    console.error('Failed to fetch news detail:', error)
  }
}

const fetchNewsList = async () => {
  try {
    if (!newsReleaseTitleList.value?.length) {
      await newsListStore.fetchNewsReleaseTitleList({ variable: '1' })
    }
  } catch (error) {
    console.error('Failed to fetch news list:', error)
  }
}

const formattedDate = computed(() => {
  try {
    if (!newsDetail.value || !newsDetail.value.dataTime) {
      return ''
    }
    return _formatDateStr(newsDetail.value.dataTime)
  } catch (error) {
    console.error('Error formatting date:', error)
    return ''
  }
})

const switchNews = newsId => {
  router.push({ name: ROUTES.PC.NEWS_DETAIL, params: { id: String(newsId) } })
}

// 监听路由参数变化
watch(() => route.params.id, fetchNewsDetail, { immediate: true })

onMounted(async () => {
  await fetchNewsList()
  await fetchNewsDetail()
})
</script>

<style lang="scss" scoped>
.news-detail-page-wrapper {
  background-color: #000;
  font-family: Poppins;

  *:not(.van-icon, .van-icon *) {
    font-family: Poppins;
  }
}

.news-detail-container {
  display: flex;
  max-width: 11.6rem;
  margin: 1rem auto;
  padding: 0.8rem 0.24rem;
  gap: 0.8rem;
  color: #fff;
}

.toc-sidebar {
  position: sticky;
  top: 1.2rem;
  width: 3.18rem;
  padding: 0.24rem;
  flex-shrink: 0;
  align-self: flex-start;
  border-radius: 4px;
  border: 1px solid rgb(81 109 167 / 37%);
  background: rgb(255 255 255 / 4%);
  overflow: hidden;

  &::before {
    position: absolute;
    top: -1.25rem;
    right: -1.92rem;
    z-index: -1;
    width: 3.91rem;
    height: 3.91rem;
    background: #3b76ec;
    content: '';
    border-radius: 3.91rem;
    opacity: 0.3;
    filter: blur(1.82rem);
  }

  ul {
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
    width: 100%;
    margin: 0;
    padding: 0;
    list-style: none;
  }
}

.toc-item {
  position: relative;
  padding: 0.2rem 0;
  padding-left: 0.3rem;
  cursor: pointer;

  a {
    display: block;
    color: #fff;
    font-size: 0.16rem;
    font-weight: 300;
    text-decoration: none;
    transition: color 0.3s;
    font-style: normal;
    line-height: 120%;
    word-break: break-word;
  }

  &::before {
    position: absolute;
    top: 50%;
    left: 0;
    width: 0.12rem;
    height: 0.12rem;
    content: '';
    transform: translateY(-50%);
    border: 1px solid #4b5563;
    transition: all 0.3s;
    border-radius: 50%;
  }

  &.active a {
    color: $primary-light-blue;
  }

  &.active::before {
    background-color: #516da7;
    border-color: #516da7;
  }

  &:not(:last-child)::after {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0.3rem;
    height: 1px;
    content: '';
    background-color: rgb(75 85 99 / 40%);
  }
}

.content-area {
  flex: 1;
  min-width: 0;
}

.article-header {
  margin-bottom: 0.4rem;

  .meta-info {
    display: flex;
    align-items: center;
    color: #76808f;
    font-size: 0.16rem;
    font-weight: 600;
    gap: 0.2rem;
    margin-bottom: 0.16rem;
    font-style: normal;
    line-height: normal;

    .author {
      color: #93b7ff;
    }
  }

  .article-title {
    color: #fff;
    font-size: 0.52rem;
    font-weight: 700;
    margin-bottom: 0.24rem;
    font-style: normal;
    line-height: 120%;
    text-transform: capitalize;
  }
}

.article-body {
  .article-content {
    color: #fff;
    font-size: 0.2rem;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;

    :deep(h2) {
      color: #fff;
      font-size: 0.3rem;
      font-weight: 600;
      margin-top: 0.4rem;
      margin-bottom: 0.2rem;
    }

    :deep(h3) {
      color: #fff;
      font-size: 0.24rem;
      font-weight: 600;
      margin-top: 0.3rem;
      margin-bottom: 0.15rem;
    }

    :deep(p) {
      font-size: 0.16rem;
      line-height: 1.8;
      margin-bottom: 0.2rem;
    }

    :deep(ul) {
      list-style-position: inside;
      padding-left: 0.2rem;
      margin-bottom: 0.2rem;
    }

    :deep(li) {
      color: #d1d5db;
      font-size: 0.16rem;
      line-height: 1.8;
      margin-bottom: 0.1rem;
    }

    :deep(strong) {
      font-weight: 600;
    }

    :deep(em) {
      font-style: italic;
    }
  }
}

.loading-container,
.not-found-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  color: #fff;
  font-size: 0.2rem;
}
</style>

<style lang="scss">
.article-body {
  .article-content {
    img,
    table {
      max-width: 100%;
    }

    table {
      width: 100% !important;
      max-width: 100%;
      border-collapse: collapse;
      border-spacing: 0;
    }
  }
}
</style>
