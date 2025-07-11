<template>
  <section class="how-it-works-section">
    <h2 class="section-title">How It Works</h2>
    <div class="works-container">
      <!-- Column 1 -->
      <div class="works-column">
        <div
          v-for="item in column1Items"
          :key="item.number"
          :class="['work-item', `work-item--${item.type}`]"
          :style="{ order: item.number }"
        >
          <div class="item-content">
            <h3 class="item-title">{{ item.title }}</h3>
            <p class="item-description">{{ item.description }}</p>
          </div>
          <div class="item-bg-number">{{ item.number }}</div>
        </div>
      </div>
      <!-- Column 2 -->
      <div class="works-column">
        <div
          v-for="item in column2Items"
          :key="item.number"
          :class="['work-item', `work-item--${item.type}`]"
          :style="{ order: item.number }"
        >
          <div class="item-content">
            <h3 class="item-title">{{ item.title }}</h3>
            <p class="item-description">{{ item.description }}</p>
          </div>
          <div class="item-bg-number">{{ item.number }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'

defineOptions({
  name: 'HowItWorks'
})

const workItems = ref([
  {
    number: 1,
    title: 'Select The Type Of Challenge You Want To Participate In',
    description: 'Use V Proptrader To Help You Trade Successfully And Achieve Maximum Returns',
    type: 'short'
  },
  {
    number: 2,
    title: 'Achieve Goals And Pass Challenges',
    description:
      'By Meeting The Risk Requirements And Profit Requirements Needed To Complete The Challenges, You Will Successfully Pass Them',
    type: 'long'
  },
  {
    number: 3,
    title: 'Obtain A Real Capital Account',
    description:
      'You Will Obtain A Real Capital Account For Trading Without The Need For Profit Targets',
    type: 'long'
  },
  {
    number: 4,
    title: 'Profit Withdrawal And Challenge Fee Refund',
    description:
      'You Can Withdraw At Any Time. We Support Various Methods Such As Digital Currency, Visa, Mastercard, And Local Banks.',
    type: 'short'
  }
])

const column1Items = computed(() => workItems.value.filter((_, index) => index % 2 === 0))
const column2Items = computed(() => workItems.value.filter((_, index) => index % 2 !== 0))
</script>

<style lang="scss" scoped>
.how-it-works-section {
  padding: 1rem 0.24rem;
  text-align: center;
}

.section-title {
  color: #fff;
  font-size: 0.48rem;
  font-weight: 600;
  margin-bottom: 0.8rem;
}

.works-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.48rem;
  max-width: 11.6rem;
  margin: 0 auto;

  @media (width >= 768px) {
    flex-direction: row;
  }
}

.works-column {
  /* On mobile, "unwrap" the columns so items can be ordered freely */
  display: contents;

  /* On desktop, they become actual flex columns */
  @media (width >= 768px) {
    display: flex;
    flex-direction: column;
    flex: 1;
  }
}

.work-item {
  position: relative;
  width: 5.56rem;
  padding: 0.4rem;
  color: #fff;
  text-align: left;
  border-radius: 0.24rem;
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
  overflow: hidden;

  &--short {
    background-image: url('@/assets/images/home/how-it-works_short.png');
    min-height: 3.18rem;
  }

  &--long {
    background-image: url('@/assets/images/home/how-it-works_long.png');
    min-height: 4.38rem;
  }
}

.item-content {
  position: relative;
  z-index: 2;
}

.item-title {
  font-size: 0.2rem;
  font-weight: 600;
  margin-bottom: 0.16rem;
  max-width: 80%;
}

.item-description {
  color: #a0a0a0;
  font-size: 0.14rem;
  max-width: 80%;
  line-height: 1.6;
}

.item-bg-number {
  position: absolute;
  right: -0.2rem;
  bottom: -0.4rem;
  z-index: 1;
  color: rgb(255 255 255 / 5%);
  font-size: 2.8rem;
  font-weight: 700;
  user-select: none;
}
</style>
