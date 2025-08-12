import { ROUTES } from '@/constants/routes'

// 可配置：允许展示 TopTickerBar 的路由 name 列表
// 默认仅首页展示（保持迁移前行为）
export const TOP_TICKER_BAR_ALLOWED_ROUTES_PC = [ROUTES.PC.HOME_MAIN]

export const TOP_TICKER_BAR_ALLOWED_ROUTES_MOBILE = [ROUTES.HOME_MAIN]

export const isTopTickerBarAllowedRoute = (routeName, isPCDevice) => {
  const allowed = isPCDevice
    ? TOP_TICKER_BAR_ALLOWED_ROUTES_PC
    : TOP_TICKER_BAR_ALLOWED_ROUTES_MOBILE
  return allowed.includes(routeName)
}
