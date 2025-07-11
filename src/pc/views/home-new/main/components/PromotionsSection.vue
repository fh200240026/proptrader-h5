<template>
  <section class="promotions-section">
    <div class="section-header">
      <motion.h2
        class="section-title"
        :initial="{ opacity: 0, y: 50 }"
        :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }"
      >
        Promotions
      </motion.h2>
      <motion.p
        class="section-subtitle"
        :initial="{ opacity: 0, y: 50 }"
        :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }"
      >
        Once You Meet The Trading Objectives, <br />
        You'll Unlock A Funded Account And Start Earning Your Share Of The Profits.
      </motion.p>
    </div>

    <motion.div
      class="promotions-list"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.3 } }"
    >
      <div v-for="promotion in promotions" :key="promotion.id" class="promotion-card">
        <img :src="promotion.image" :alt="promotion.alt" class="promotion-image" />
      </div>
    </motion.div>
  </section>
</template>

<script setup>
import { motion } from 'motion-v'
import promotions1 from '@/assets/images/home/promotions_1.png'
import promotions2 from '@/assets/images/home/promotions_2.png'
import promotions3 from '@/assets/images/home/promotions_3.png'

defineOptions({
  name: 'PromotionsSection'
})

const promotions = [
  { id: 1, image: promotions1, alt: 'Promotion 1' },
  { id: 2, image: promotions2, alt: 'Promotion 2' },
  { id: 3, image: promotions3, alt: 'Promotion 3' }
]
</script>

<style lang="scss" scoped>
.promotions-section {
  margin: 1rem auto;
  text-align: center;
  max-width: 11.6rem;
}

.section-header {
  margin-bottom: 0.6rem;
}

.promotions-list {
  display: flex;
  gap: 0.24rem;
  overflow-x: auto;
}

.promotion-card {
  width: 3.7rem;
  flex-shrink: 0;
  overflow: hidden;
  cursor: pointer;
}

.promotion-image {
  display: block;
  width: 100%;
  height: auto;
}
</style>
