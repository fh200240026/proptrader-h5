<template>
  <section class="rate-app-section">
    <header class="section-header">
      <div class="header-content">
        <div class="title-wrapper">
          <h2 class="section-title">Rate this app</h2>
        </div>
      </div>
    </header>

    <div class="section-content">
      <div class="rate-description">Tell others what you think</div>
      <div class="rating-stars">
        <button
          v-for="i in 5"
          :key="i"
          class="star-button"
          :class="{ 'is-active': i <= selectedRating }"
          :aria-label="`Rate ${i} out of 5 stars`"
          @click="handleRating(i)"
        >
          <svg class="star-icon" width="24" height="24" viewBox="0 0 24 24">
            <path
              d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
            ></path>
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const selectedRating = ref(0)

const handleRating = stars => {
  selectedRating.value = stars
}
</script>

<style lang="scss" scoped>
.rate-app-section {
  padding: 24px 0;

  .section-header {
    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;

      .title-wrapper {
        flex: 1;
      }

      .section-title {
        margin: 0;
        color: rgb(32 33 36);
        font-family: 'Google Sans', 'Noto Sans Myanmar UI', arial, sans-serif;
        font-size: 1.125rem;
        font-weight: 500;
        line-height: 1.5rem;
      }
    }
  }

  .section-content {
    .rate-description {
      color: rgb(95 99 104);
      font-family: Roboto, arial, sans-serif;
      font-size: 0.875rem;
      line-height: 1.25rem;
      margin-bottom: 16px;
    }

    .rating-stars {
      display: flex;
      gap: 4px;

      .star-button {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 48px;
        height: 48px;
        padding: 12px;
        background: none;
        border: none;
        border-radius: 50%;
        cursor: pointer;

        &:hover {
          background-color: rgb(32 33 36 / 4%);
        }

        .star-icon {
          fill: rgb(218 220 224);
          transition: fill 0.2s ease;
        }

        &:hover .star-icon,
        &.is-active .star-icon {
          fill: rgb(1 135 95);
        }
      }
    }
  }
}
</style>
