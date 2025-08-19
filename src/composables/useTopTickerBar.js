import { computed, ref, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { isTopTickerBarAllowedRoute } from '@/constants/top-ticker-bar'
import { detectDeviceType } from '@/composables/useDeviceType'
import { useEventListStore } from '@/stores/event-list'

// 统一的 TopTickerBar 显示逻辑
export const useTopTickerBar = (options = {}) => {
  const route = useRoute()

  // 在组合式函数内部调用 store
  const eventListStore = useEventListStore()

  // 获取并整理数据：只保留有 bannerContent 的活动，并按 weight 从大到小排序
  const banners = computed(() => {
    const list = Array.isArray(eventListStore.eventList) ? eventListStore.eventList : []
    return list
      .filter(item => (item.bannerContent || '').trim().length > 0)
      .sort((a, b) => Number(b.weight || 0) - Number(a.weight || 0))
  })

  // 是否有可显示的banner数据
  const hasValidBanners = computed(() => banners.value.length > 0)

  const effectiveIsPC = computed(() => {
    return detectDeviceType()
  })

  const showTopTickerBar = ref(false)

  // 路由变化、设备类型变化或数据变化时，实时更新展示状态
  watch(
    [() => route.name, () => effectiveIsPC.value, () => hasValidBanners.value],
    () => {
      const isRouteAllowed = isTopTickerBarAllowedRoute(route.name, effectiveIsPC.value)
      showTopTickerBar.value = isRouteAllowed && hasValidBanners.value
    },
    { immediate: true }
  )

  // 当显示公告条且为 PC 时，Header 需要下移的偏移量
  const headerOffsetRem = computed(() =>
    showTopTickerBar.value && effectiveIsPC.value ? '0.42rem' : '0'
  )

  onMounted(() => {
    // 使用 store 的 fetchEventList 方法，自动避免重复请求
    eventListStore.fetchEventList({ page: 1, limit: 100 })
  })

  return {
    isPCDeviceEffective: effectiveIsPC,
    showTopTickerBar,
    headerOffsetRem,
    banners,
    rawEvents: computed(() => eventListStore.eventList),
    hasValidBanners,
    fetchEvents: () => eventListStore.fetchEventList({ page: 1, limit: 100 }),
    loading: computed(() => eventListStore.loading),
    error: computed(() => eventListStore.error)
  }
}
