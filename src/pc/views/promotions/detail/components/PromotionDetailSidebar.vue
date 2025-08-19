<template>
  <SideNavigation
    :title="sidebarTitle"
    :nav-items="navItems"
    :default-open="false"
    @item-click="handleNavItemClick"
    @toggle="handleNavToggle"
  />
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useEventListStore } from '@/stores/event-list'
import { storeToRefs } from 'pinia'
import SideNavigation from '@/pc/components/common/SideNavigation.vue'

defineOptions({
  name: 'PromotionDetailSidebar'
})

const props = defineProps({
  // 自定义标题，如果不提供则根据内容自动判断
  title: {
    type: String,
    default: ''
  },
  // 当前活动ID（用于高亮当前项）
  currentActivityId: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['item-click', 'toggle', 'activity-change'])

const route = useRoute()
const router = useRouter()
const eventListStore = useEventListStore()
const { eventList, loading } = storeToRefs(eventListStore)

// 计算侧边栏标题
const sidebarTitle = computed(() => {
  if (props.title) {
    return props.title
  }

  if (eventList.value && eventList.value.length > 0) {
    return 'Promotions'
  }

  return 'Navigation'
})

// 计算导航项
const navItems = computed(() => {
  // 使用eventList数据
  if (eventList.value && eventList.value.length > 0) {
    const currentId = props.currentActivityId || route.params.id
    return eventList.value.map(item => ({
      id: item.promotionsId,
      label: item.promotionName,
      active: item.promotionsId === currentId,
      type: 'activity',
      data: item
    }))
  }

  return []
})

// 处理导航项点击
const handleNavItemClick = (item, index) => {
  emit('item-click', item, index)

  // 如果是活动类型的导航项，处理路由跳转
  if (item.type === 'activity' && item.id && item.id !== route.params.id) {
    router.push({
      name: 'PromotionDetail',
      params: { id: item.id }
    })
    emit('activity-change', item.data)
  }

  // 如果是内容类型的导航项，可以处理页面内滚动等逻辑
  if (item.type === 'content') {
    console.log('Content navigation:', item.id)
    // 这里可以添加滚动到对应内容区域的逻辑
  }
}

// 处理侧边栏折叠状态
const handleNavToggle = isOpen => {
  emit('toggle', isOpen)
}

// 获取活动列表数据
const fetchEventList = async () => {
  if (eventList.value.length === 0 && !loading.value) {
    try {
      await eventListStore.fetchEventList({ page: 1, limit: 100 })
    } catch (error) {
      console.error('Failed to fetch event list:', error)
    }
  }
}

// 监听路由变化，更新活动状态
watch(
  () => route.params.id,
  () => {
    // 路由变化时可以在这里处理一些逻辑
  },
  { immediate: true }
)

onMounted(() => {
  // 总是获取活动列表数据，以便用户可以在不同模式间切换
  fetchEventList()
})
</script>

<style lang="scss" scoped>
// 这里可以添加特定于PromotionDetailSidebar的样式
// 大部分样式已经在SideNavigation组件中定义
</style>
