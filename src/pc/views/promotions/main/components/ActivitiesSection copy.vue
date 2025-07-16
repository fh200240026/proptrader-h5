<template>
  <section class="activities-section">
    <motion.h2
      class="section-title"
      :initial="{ opacity: 0, y: 50 }"
      :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }"
    >
      Near-Term Activities
    </motion.h2>
    <div class="activities-grid">
      <motion.div
        v-for="(activity, index) in activities"
        :key="index"
        class="activity-card"
        :class="{ disabled: activity.participated }"
        :initial="{ opacity: 0, y: 50 }"
        :in-view="{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 * index } }"
      >
        <div v-if="activity.participated" class="disabled-mask">
          <span class="participated-text">Already Participated</span>
        </div>
        <div class="card-content">
          <div class="text-content">
            <h3 class="card-title">{{ activity.title }}</h3>
            <p class="card-description">{{ activity.description }}</p>
          </div>
          <div class="card-image-container">
            <!-- <img src="@/assets/images/home/visa-card.png" alt="Visa Card" class="card-image" /> -->
          </div>
        </div>
        <div class="card-footer">
          <ActionButton
            class="btn-learn-more"
            text="Learn More"
            buttonType="white"
            :disabled="activity.participated"
            min-width="1.2rem"
            min-height="0.4rem"
          />
        </div>
      </motion.div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { motion } from 'motion-v'
import ActionButton from '@/pc/components/common/ActionButton.vue'

defineOptions({
  name: 'ActivitiesSection'
})

const activities = ref([
  {
    title: 'New User Benefits',
    description: 'Invite One Friend To Register And Complete Identity Verification',
    participated: false
  },
  {
    title: 'New User Benefits',
    description: 'Invite One Friend To Register And Complete Identity Verification',
    participated: false
  },
  {
    title: 'New User Benefits',
    description: 'Invite One Friend To Register And Complete Identity Verification',
    participated: false
  },
  {
    title: 'New User Benefits',
    description: 'Invite One Friend To Register And Complete Identity Verification',
    participated: false
  },
  {
    title: 'New User Benefits',
    description: 'Invite One Friend To Register And Complete Identity Verification',
    participated: true
  },
  {
    title: 'New User Benefits',
    description: 'Invite One Friend To Register And Complete Identity Verification',
    participated: true
  }
])
</script>

<style lang="scss" scoped>
.activities-section {
  position: relative;
  z-index: 15;
  margin: 1rem auto;
  padding: 0 0.24rem;
  max-width: 12rem;
}

.section-title {
  margin-bottom: 0.6rem;
}

.activities-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(3.8rem, 1fr));
  gap: 0.4rem;
  justify-items: center;
}

.activity-card {
  position: relative;
  width: 5.56rem;
  height: 3.1rem;
  padding: 0.3rem;
  background-image: url('@/assets/images/promotion/card-background.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border-radius: 0.2rem;
  overflow: hidden;

  // border: 1px solid rgb(59 130 246 / 30%);

  border: 1px solid #516da7;

  // transition: all 0.5s ease;
  cursor: pointer;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 1.13rem;
    width: 1.42rem;
    height: 0.02rem;
    rotate: 180deg;
    background: linear-gradient(
      90deg,
      rgb(40 48 100 / 0%) 0%,
      #eaedff 10.58%,
      rgb(255 246 164 / 30%) 23.08%,
      rgb(47 92 255 / 58%) 40.87%,
      rgb(40 48 100 / 0%) 100%
    );
    box-shadow: 0 0 12.8px 0 rgb(115 99 255 / 50%);
  }

  &::after {
    content: '';
    position: absolute;
    top: -1.07rem;
    right: -0.77rem;
    z-index: 1;
    width: 2.15rem;
    height: 2.15rem;
    background: linear-gradient(228deg, #f3f7ff 42.55%, #214386 83.23%);
    transform: rotate(2.268deg);
    flex-shrink: 0;
    filter: blur(1.045rem);
    opacity: 0;
    transition: opacity 0.6s ease-in-out;
  }

  &:hover:not(.disabled) {
    // translate: 0 -0.1rem;
    box-shadow: 0 10px 30px rgb(0 0 0 / 20%);

    &::after {
      opacity: 1;
    }
  }

  &.disabled {
    .btn-learn-more {
      background: #4b5563;
      cursor: not-allowed;
    }
  }
}

.disabled-mask {
  position: absolute;
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: center;
  inset: 0;
  background-color: rgb(0 0 0 / 80%);
  border-radius: inherit;
}

.card-content {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.3rem;
  max-width: 2.68rem;
}

.text-content {
  .card-title {
    color: #fff;
    font-size: 0.3rem;
    font-weight: 500;
    margin-bottom: 0.1rem;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
  }

  .card-description {
    color: #8297c0;
    font-size: 0.18rem;
    font-weight: 400;
    font-style: normal;
    line-height: normal;
    text-transform: capitalize;
  }
}

.card-image-container {
  .card-image {
    width: 1.2rem;
  }
}

.card-footer {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.btn-learn-more {
  margin: 0 !important;
}

.participated-text {
  color: #fff;
  font-size: 0.3rem;
  font-weight: 500;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
  white-space: nowrap;
}
</style>
