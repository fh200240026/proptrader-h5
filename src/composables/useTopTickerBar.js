import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { isTopTickerBarAllowedRoute } from '@/constants/top-ticker-bar'
import { detectDeviceType } from '@/composables/useDeviceType'

// 统一的 TopTickerBar 显示逻辑
export const useTopTickerBar = (options = {}) => {
  const route = useRoute()

  const effectiveIsPC = computed(() => {
    return detectDeviceType()
  })

  const showTopTickerBar = ref(false)

  // 路由变化或设备类型变化时，实时更新展示状态
  watch(
    [() => route.name, () => effectiveIsPC.value],
    () => {
      showTopTickerBar.value = isTopTickerBarAllowedRoute(route.name, effectiveIsPC.value)
    },
    { immediate: true }
  )

  // 当显示公告条且为 PC 时，Header 需要下移的偏移量
  const headerOffsetRem = computed(() =>
    showTopTickerBar.value && effectiveIsPC.value ? '0.42rem' : '0'
  )

  return {
    isPCDeviceEffective: effectiveIsPC,
    showTopTickerBar,
    headerOffsetRem
  }
}
