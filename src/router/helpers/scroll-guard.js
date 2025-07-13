/**
 * 强制重置所有滚动容器到顶部
 */
function forceScrollToTop() {
  // 立即执行滚动重置
  const appContainer = document.getElementById('app')
  if (appContainer) {
    appContainer.scrollTop = 0
  }

  // 重置其他滚动容器
  const scrollWrappers = document.querySelectorAll('.scroll-wrapper')
  scrollWrappers.forEach(wrapper => {
    wrapper.scrollTop = 0
  })

  const pageContainers = document.querySelectorAll('.page-container')
  pageContainers.forEach(container => {
    container.scrollTop = 0
  })

  // 重置 body 和 html（以防万一）
  document.body.scrollTop = 0
  document.documentElement.scrollTop = 0
}

/**
 * 设置滚动守卫
 * @param {import('vue-router').Router} router - Vue Router实例
 */
export function setupScrollGuard(router) {
  // 在路由切换前重置滚动位置
  router.beforeEach((to, from, next) => {
    forceScrollToTop()
    next()
  })

  // 在路由切换后再次确保滚动位置重置
  router.afterEach((to, from) => {
    // 使用 nextTick 确保 DOM 更新完成
    setTimeout(() => {
      forceScrollToTop()
    }, 50)
  })
}
