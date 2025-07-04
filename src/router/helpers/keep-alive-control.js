import { ROUTES } from '@/constants/routes'
import { keepAliveViewsManager } from '@/composables/useKeepAliveViews'

// 定义需要在特定路由跳转时移除keep-alive的规则
export const REMOVE_KEEP_ALIVE_RULES = [
  // 从 add-deposit-funds 跳转到 deposit-funds 时，移除 AddDepositFunds 组件的缓存
  {
    from: ROUTES.ADD_DEPOSIT_FUNDS,
    to: [ROUTES.DEPOSIT_FUNDS],
    removeKeepAliveComponents: [ROUTES.ADD_DEPOSIT_FUNDS]
  },
  // 从 account-main 跳转到除了 account-detail 之外的任何路由时，移除 AccountMain 组件的缓存
  {
    from: ROUTES.ACCOUNT_MAIN,
    exclude: [ROUTES.ACCOUNT_DETAIL],
    removeKeepAliveComponents: [ROUTES.ACCOUNT_MAIN]
  },
  // 从 faq-main 跳转到除了 faq-detail 之外的任何路由时，移除 AccountMain 组件的缓存
  {
    from: ROUTES.FAQ_MAIN,
    exclude: [ROUTES.FAQ_DETAIL],
    removeKeepAliveComponents: [ROUTES.FAQ_MAIN]
  },
  // 从登录页跳转到首页时，移除 HomeMain 组件的缓存
  {
    from: ROUTES.LOGIN,
    to: [ROUTES.HOME_MAIN],
    removeKeepAliveComponents: [ROUTES.HOME_MAIN]
  }
]

// 定义需要在特定路由跳转时添加keep-alive的规则
export const ADD_KEEP_ALIVE_RULES = [
  // 从 account-main 跳转到 account-detail 时，添加 AccountMain 组件的缓存
  // 因回到列表页需要更新数据，暂时屏蔽keep-alive
  // {
  //   from: ROUTES.ACCOUNT_MAIN,
  //   to: [ROUTES.ACCOUNT_DETAIL],
  //   addKeepAliveComponents: [ROUTES.ACCOUNT_MAIN]
  // }
]

// 需要恢复keep-alive的组件名称到路由名称的映射
const COMPONENT_ROUTE_MAP = {
  AddDepositFunds: ROUTES.ADD_DEPOSIT_FUNDS,
  AccountMain: ROUTES.ACCOUNT_MAIN,
  FAQMain: ROUTES.FAQ_MAIN,
  HomeMain: ROUTES.HOME_MAIN,
  HomeMainPC: ROUTES.PC.HOME_MAIN
}

/**
 * 设置keep-alive控制守卫
 * @param {import('vue-router').Router} router - Vue Router实例
 */
export function setupKeepAliveControlGuard(router) {
  // 初始化keep-alive列表
  keepAliveViewsManager.initialize(router.options.routes)

  router.beforeEach((to, from, next) => {
    console.log('路由守卫触发 ================')
    console.log('从路由:', from.name)
    console.log('到路由:', to.name)

    // 检查是否需要恢复某些组件的keep-alive
    Object.entries(COMPONENT_ROUTE_MAP).forEach(([componentName, routeName]) => {
      if (to.name === routeName) {
        console.log(`检测到进入 ${routeName} 路由，尝试恢复 ${componentName} 的keep-alive状态`)
        keepAliveViewsManager.restore(componentName)
      }
    })

    // 查找匹配的移除规则
    const matchedRemoveRule = REMOVE_KEEP_ALIVE_RULES.find(rule => {
      if (rule.from !== from.name) return false

      // 如果有 exclude 配置，检查目标路由是否不在排除列表中
      if (rule.exclude) {
        return !rule.exclude.includes(to.name)
      }

      // 如果有 to 配置，检查目标路由是否在目标列表中
      if (rule.to) {
        return rule.to.includes(to.name)
      }

      // 如果既没有 exclude 也没有 to，则匹配所有目标路由
      return true
    })

    if (matchedRemoveRule) {
      console.log('找到匹配的移除规则:', matchedRemoveRule)
      matchedRemoveRule.removeKeepAliveComponents.forEach(componentName => {
        console.log(`正在移除组件 ${componentName} 的keep-alive`)
        keepAliveViewsManager.remove(componentName)
      })
    }

    // 查找匹配的添加规则
    const matchedAddRule = ADD_KEEP_ALIVE_RULES.find(rule => {
      if (rule.from !== from.name) return false

      // 如果有 exclude 配置，检查目标路由是否不在排除列表中
      if (rule.exclude) {
        return !rule.exclude.includes(to.name)
      }

      // 如果有 to 配置，检查目标路由是否在目标列表中
      if (rule.to) {
        return rule.to.includes(to.name)
      }

      // 如果既没有 exclude 也没有 to，则匹配所有目标路由
      return true
    })

    if (matchedAddRule) {
      console.log('找到匹配的添加规则:', matchedAddRule)
      matchedAddRule.addKeepAliveComponents.forEach(componentName => {
        console.log(`正在添加组件 ${componentName} 的keep-alive`)
        keepAliveViewsManager.add(componentName)
      })
    }

    next()
    console.log('路由守卫结束 ================\n')
  })
}
