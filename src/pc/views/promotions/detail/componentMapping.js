import DefaultDetail from './components/DefaultDetail.vue'
import FreeChallengeDetail from './components/FreeChallengeDetail.vue'
import Buy1Get1Detail from './components/Buy1Get1Detail.vue'

// 特殊活动ID常量
export const SPECIAL_ACTIVITY_IDS = {
  FREE_CHALLENGE: '1906535435844386821',
  Buy1Get1Detail: '123'
}

// 活动ID到组件的映射配置
const ACTIVITY_COMPONENT_MAP = {
  [SPECIAL_ACTIVITY_IDS.FREE_CHALLENGE]: FreeChallengeDetail,
  // 可以在这里添加更多特殊活动的映射
  // '其他活动ID': OtherDetailComponent
  [SPECIAL_ACTIVITY_IDS.Buy1Get1Detail]: Buy1Get1Detail
}

/**
 * 根据活动ID获取对应的详情页组件
 * @param {string} activityId - 活动ID
 * @returns {Object} Vue组件
 */
export function getDetailComponent(activityId) {
  // 检查是否有特定的组件映射
  if (ACTIVITY_COMPONENT_MAP[activityId]) {
    return ACTIVITY_COMPONENT_MAP[activityId]
  }

  // 默认返回通用详情页组件
  return DefaultDetail
}

/**
 * 检查是否为特殊活动
 * @param {string} activityId - 活动ID
 * @returns {boolean}
 */
export function isSpecialActivity(activityId) {
  return Boolean(ACTIVITY_COMPONENT_MAP[activityId])
}

/**
 * 获取组件名称（用于调试）
 * @param {string} activityId - 活动ID
 * @returns {string}
 */
export function getComponentName(activityId) {
  const component = getDetailComponent(activityId)
  return component?.name || component.__name || 'DefaultDetail'
}
