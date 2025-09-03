<template>
  <aside class="side-nav" :class="{ collapsed: !isOpen }">
    <div class="nav-header">
      <span v-if="isOpen" class="nav-title">{{ title }}</span>
      <button class="btn-nav-toggle" @click="toggleNav">
        <span v-if="!isOpen" class="toggle-icon">☰</span>
        <el-icon v-if="isOpen" class="close-arrow">
          <Close />
        </el-icon>
      </button>
    </div>
    <ul v-if="isOpen && navItems.length > 0">
      <li
        v-for="(item, index) in navItems"
        :key="item.id || index"
        class="nav-item"
        :class="{ active: item.active }"
        @click="handleItemClick(item, index)"
      >
        <a>{{ item.label }}</a>
      </li>
    </ul>
  </aside>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { Close } from '@element-plus/icons-vue'

defineOptions({
  name: 'StickySideNavigation'
})

const props = defineProps({
  title: {
    type: String,
    default: 'Navigation'
  },
  navItems: {
    type: Array,
    default: () => []
  },
  defaultOpen: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['item-click', 'toggle'])

const isOpen = ref(props.defaultOpen)
const screenWidth = ref(window.innerWidth)

const toggleNav = () => {
  isOpen.value = !isOpen.value
  emit('toggle', isOpen.value)
}

const handleItemClick = (item, index) => {
  emit('item-click', item, index)
}

const handleResize = () => {
  const newWidth = window.innerWidth
  const oldWidth = screenWidth.value
  screenWidth.value = newWidth

  // 基于浏览器宽度的自动折叠逻辑
  // 1160px(内容宽度) + 318px * 2 (侧边栏宽度) = 1796px
  const minRequiredWidth = 1796

  if (newWidth < minRequiredWidth && isOpen.value) {
    // 宽度不足时自动关闭
    isOpen.value = false
    emit('toggle', isOpen.value)
    console.log('Auto-collapsed sidebar: width', newWidth, '< required', minRequiredWidth)
  } else if (newWidth >= minRequiredWidth && !isOpen.value) {
    // 宽度充足时自动展开
    isOpen.value = true
    emit('toggle', isOpen.value)
    console.log('Auto-expanded sidebar: width', newWidth, '>= required', minRequiredWidth)
  }
}

onMounted(() => {
  window.addEventListener('resize', handleResize)

  // 初始检查宽度，设置合适的初始状态
  handleResize()
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<style lang="scss" scoped>
.side-nav {
  position: sticky;
  top: 1rem;
  left: 0;
  z-index: 100;
  width: 3.18rem;
  padding: 0.16rem;
  background: #0c1526;
  align-self: flex-start;
  border: 1px solid rgb(81 109 167 / 37%);
  border-radius: 4px;
  overflow: hidden;
  flex-shrink: 0;

  &::after {
    position: absolute;
    top: -1.25rem;
    right: -1.92rem;
    z-index: -1;
    width: 3.91rem;
    height: 3.91rem;
    background: $primary-color;
    border-radius: 50%;
    opacity: 0.6;
    filter: blur(1.82rem);
    content: '';
    pointer-events: none;
  }

  &.collapsed {
    width: 0.5rem;
    padding: 0;

    .btn-nav-toggle {
      width: 100%;
      min-width: auto;
    }
  }

  .nav-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;

    .nav-title {
      color: #fff;
      font-size: 0.14rem;
      font-weight: 600;
      flex-grow: 1;
    }
  }

  .btn-nav-toggle {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0.06rem;
    background: rgb(255 255 255 / 10%);
    border: 1px solid rgb(255 255 255 / 20%);
    border-radius: 3px;
    color: #fff;
    cursor: pointer;

    &:hover {
      background: rgb(255 255 255 / 15%);
      border-color: rgb(255 255 255 / 30%);
    }

    .toggle-icon {
      font-size: 0.16rem;
      font-weight: bold;
    }

    .close-arrow {
      font-size: 0.16rem;

      &:hover {
        transform: scale(1.1);
      }
    }
  }

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
    margin-top: 0.08rem;
  }

  .nav-item {
    position: relative;
    margin-bottom: 0.04rem;
    padding: 0.1rem 0.12rem;
    border-radius: 3px;
    font-size: 0.14rem;
    cursor: pointer;
    line-height: 1.2;

    a {
      color: #fff;
      text-decoration: none;
      transition: color 0.3s;
    }

    &.active {
      // color: #818cf8;
      color: $primary-color;
      background-color: rgb(79 70 229 / 20%);

      a {
        // color: #818cf8;
        color: $primary-color;
      }
    }

    &:hover:not(.active) {
      background-color: rgb(255 255 255 / 5%);
    }
  }
}
</style>
