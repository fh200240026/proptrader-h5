<template>
  <header class="header-wrapper" role="banner">
    <nav class="nav-primary">
      <!-- Google Play Logo -->
      <a class="logo-link" aria-label="Google Play logo">
        <svg
          class="logo-icon"
          aria-hidden="true"
          viewBox="0 0 40 40"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path fill="none" d="M0,0h40v40H0V0z"></path>
          <g>
            <path
              d="M19.7,19.2L4.3,35.3c0,0,0,0,0,0c0.5,1.7,2.1,3,4,3c0.8,0,1.5-0.2,2.1-0.6l0,0l17.4-9.9L19.7,19.2z"
              fill="#EA4335"
            ></path>
            <path
              d="M35.3,16.4L35.3,16.4l-7.5-4.3l-8.4,7.4l8.5,8.3l7.5-4.2c1.3-0.7,2.2-2.1,2.2-3.6C37.5,18.5,36.6,17.1,35.3,16.4z"
              fill="#FBBC04"
            ></path>
            <path
              d="M4.3,4.7C4.2,5,4.2,5.4,4.2,5.8v28.5c0,0.4,0,0.7,0.1,1.1l16-15.7L4.3,4.7z"
              fill="#4285F4"
            ></path>
            <path
              d="M19.8,20l8-7.9L10.5,2.3C9.9,1.9,9.1,1.7,8.3,1.7c-1.9,0-3.6,1.3-4,3c0,0,0,0,0,0L19.8,20z"
              fill="#34A853"
            ></path>
          </g>
        </svg>
        <span class="logo-text">Google Play</span>
      </a>

      <!-- Main Navigation -->
      <div class="nav-tabs-wrapper">
        <div class="nav-tabs-container">
          <div class="nav-tabs-list" role="tablist">
            <button
              v-for="(tab, index) in tabs"
              :key="index"
              :class="['nav-tab-item', { 'is-active': tab.active }]"
              role="tab"
              :aria-selected="tab.active"
              @click="handleTabClick(index)"
            >
              <span class="nav-tab-text">{{ tab.name }}</span>
              <span :class="['nav-tab-indicator', { 'is-active': tab.active }]"></span>
            </button>
          </div>
        </div>
      </div>
    </nav>

    <!-- Secondary Navigation -->
    <div class="nav-secondary">
      <nav class="nav-secondary-list">
        <a
          v-for="(item, index) in secondaryNav"
          :key="index"
          :class="['nav-secondary-item', { 'is-active': item.active }]"
          role="tab"
          :aria-selected="item.active"
        >
          <div class="nav-secondary-icon">
            <component :is="item.icon" />
          </div>
          <div class="nav-secondary-text">{{ item.name }}</div>
        </a>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import GameIcon from './icons/GameIcon.vue'
import AppIcon from './icons/AppIcon.vue'
import MovieIcon from './icons/MovieIcon.vue'
import BookIcon from './icons/BookIcon.vue'
import KidsIcon from './icons/KidsIcon.vue'

const tabs = ref([
  { name: 'game', active: false },
  { name: 'Apps', active: true },
  { name: 'movies', active: false },
  { name: 'books', active: false },
  { name: 'Children', active: false },
  { name: 'nobody', active: false }
])

const secondaryNav = ref([
  {
    name: 'game',
    icon: GameIcon,
    active: false
  },
  {
    name: 'Application',
    icon: AppIcon,
    active: true
  },
  {
    name: 'Film',
    icon: MovieIcon,
    active: false
  },
  {
    name: 'books',
    icon: BookIcon,
    active: false
  },
  {
    name: 'Children',
    icon: KidsIcon,
    active: false
  }
])

const handleTabClick = index => {
  // tabs.value.forEach((tab, i) => {
  //   tab.active = i === index
  // })
}
</script>

<style lang="scss" scoped>
.header-wrapper {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  z-index: 3;
  background-color: #fff;
}

.nav-primary {
  position: relative;
  display: flex;
  align-items: center;
  height: 56px;
  padding: 0 16px;
}

.logo-link {
  display: flex;
  align-items: center;
  text-decoration: none;
  color: inherit;
  margin-right: 24px;
  min-width: 96px;

  .logo-icon {
    width: 40px;
    height: 40px;
    margin-right: 8px;
  }

  .logo-text {
    color: rgb(95 99 104);
    font-family: 'Google Sans', Roboto, Arial, sans-serif;
    font-size: 22px;
    line-height: 24px;
  }
}

.nav-tabs-wrapper {
  flex: 1;
  min-width: 0;
  margin: 0 8px;

  @media (width <= 600px) {
    display: none;
  }
}

.nav-tabs-list {
  display: flex;
  gap: 24px;
  height: 48px;
  overflow-x: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
}

.nav-tab-item {
  position: relative;
  height: 48px;
  padding: 0 8px;
  border: none;
  background: none;
  color: #5f6368;
  font-family: 'Google Sans', Roboto, Arial, sans-serif;
  font-size: 14px;
  cursor: pointer;
  white-space: nowrap;

  &.is-active {
    color: #01875f;

    .nav-tab-indicator {
      position: absolute;
      right: 0;
      bottom: 0;
      left: 0;
      height: 3px;
      background: #01875f;
      border-radius: 3px 3px 0 0;
    }
  }

  &:hover {
    color: #202124;
  }
}

.nav-secondary {
  display: none;
  background: #fff;
  border-bottom: 1px solid #dadce0;
  overflow-x: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  @media (width <= 600px) {
    position: fixed;
    bottom: 0;
    left: 0;
    z-index: 3;
    display: flex;
    justify-content: center;
    width: 100%;
    height: 56px;
    border-top: 1px solid rgb(218 220 224);
    border-bottom: none;
    background-color: #fff;
  }
}

.nav-secondary-list {
  display: flex;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 16px;

  @media (width <= 600px) {
    justify-content: space-around;
    width: 100%;
    padding: 0;
  }
}

.nav-secondary-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 16px;
  min-width: 80px;
  text-decoration: none;
  color: #5f6368;
  font-size: 14px;
  transition: color 0.2s;

  @media (width <= 600px) {
    justify-content: center;
    padding: 8px;
    min-width: 56px;
  }

  &.is-active {
    color: #01875f;

    .nav-secondary-icon {
      svg {
        fill: #01875f;
      }
    }
  }

  .nav-secondary-icon {
    height: 24px;
    margin-bottom: 4px;

    svg {
      width: 24px;
      height: 24px;
      fill: #5f6368;
      transition: fill 0.2s;
    }
  }

  .nav-secondary-text {
    font-family: 'Google Sans', Roboto, Arial, sans-serif;
    white-space: nowrap;
    font-size: 12px;

    @media (width <= 600px) {
      font-size: 11px;
    }
  }
}
</style>
