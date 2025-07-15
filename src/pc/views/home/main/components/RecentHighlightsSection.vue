<template>
  <section class="recent-highlights-section">
    <motion.h2
      class="section-title"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5 } }"
    >
      Recent <span class="highlight">Highlights</span>
    </motion.h2>

    <motion.div
      class="highlights-list"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }"
    >
      <div v-for="highlight in highlights" :key="highlight.id" class="highlight-card">
        <div class="card-image-wrapper">
          <img :src="highlight.image" :alt="highlight.title" class="card-image" />
        </div>
        <div class="card-content">
          <div class="card-header">
            <h3 class="card-title">{{ highlight.title }}</h3>
            <a :href="highlight.url" class="card-link">
              <img :src="linkButtonIcon" alt="Read more" />
            </a>
          </div>
          <span class="card-date">{{ highlight.date }}</span>
        </div>
      </div>
    </motion.div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { motion } from 'motion-v'

import highlight1 from '@/assets/images/home/recent-hightlights_1.png'
import highlight2 from '@/assets/images/home/recent-hightlights_2.png'
import highlight3 from '@/assets/images/home/recent-hightlights_3.png'
import linkButtonIcon from '@/assets/images/home/recent-hightlights-link-btn.png'

defineOptions({
  name: 'RecentHighlightsSection'
})

const highlights = ref([
  {
    id: 1,
    title: 'The Road To Omnichain Liquid Staking',
    image: highlight1,
    date: '2025/03/14 18:00',
    url: '#'
  },
  {
    id: 2,
    title: 'The Road To Omnichain Liquid Staking',
    image: highlight2,
    date: '2025/03/14 18:00',
    url: '#'
  },
  {
    id: 3,
    title: 'The Road To Omnichain Liquid Staking',
    image: highlight3,
    date: '2025/03/14 18:00',
    url: '#'
  }
])
</script>

<style lang="scss" scoped>
.recent-highlights-section {
  max-width: 11.6rem;
  margin: 1rem auto;
  padding: 0.24rem;
  color: #fff;
}

.section-title {
  font-size: 0.48rem;
  font-weight: 600;
  text-align: center;
  margin-bottom: 0.6rem;

  .highlight {
    color: #93b7ff;
  }
}

.highlights-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.24rem;

  @media (width <= 1024px) {
    grid-template-columns: 1fr;
  }
}

.highlight-card {
  overflow: hidden;
  transition: transform 0.3s ease;
  cursor: pointer;
}

.card-image-wrapper {
  height: 2rem;
  border-radius: 0.1rem;
  overflow: hidden;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-content {
  padding: 0.2rem 0;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.1rem;
  margin-bottom: 0.2rem;
}

.card-title {
  color: #fff;
  font-size: 0.18rem;
  font-weight: 500;
  font-style: normal;
  line-height: 100.2%;
  text-transform: capitalize;
}

.card-date {
  display: flex;
  align-items: center;
  color: #94a3b8;
  font-size: 0.14rem;

  &::before {
    content: '';
    display: inline-block;
    width: 0.16rem;
    height: 0.16rem;
    margin-right: 0.1rem;
    background-image: url('@/assets/images/home/date-clock.png');
    background-size: contain;
    background-repeat: no-repeat;
  }
}

.card-link img {
  width: 0.44rem;
  height: 0.44rem;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.1);
  }
}
</style>
