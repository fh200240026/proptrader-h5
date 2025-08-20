import DefaultDetail from './components/DefaultDetail.vue'
import FreeChallengeDetail from './components/FreeChallengeDetail.vue'

// 特殊活动ID常量
export const SPECIAL_ACTIVITY_IDS = {
  FREE_CHALLENGE: '1906535435844386821'
  // 可以在这里添加更多特殊活动ID
}

// 活动ID到组件的映射配置
const ACTIVITY_COMPONENT_MAP = {
  [SPECIAL_ACTIVITY_IDS.FREE_CHALLENGE]: FreeChallengeDetail
  // 可以在这里添加更多特殊活动的映射
  // '其他活动ID': OtherDetailComponent
}

/**
 * 根据活动ID获取对应的详情页组件
 * @param {string} activityId - 活动ID
 * @returns {string} 组件名称
 */
export function getDetailComponent(activityId) {
  // 检查是否有特定的组件映射
  if (ACTIVITY_COMPONENT_MAP[activityId]) {
    return 'SpecialDetail'
  }

  // 默认返回通用详情页组件
  return 'DefaultDetail'
}

/**
 * 获取特殊活动的具体组件
 * @param {string} activityId - 活动ID
 * @returns {Object} Vue组件
 */
export function getSpecialComponent(activityId) {
  return ACTIVITY_COMPONENT_MAP[activityId] || null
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
  if (isSpecialActivity(activityId)) {
    const component = ACTIVITY_COMPONENT_MAP[activityId]
    return component?.name || component.__name || 'SpecialDetail'
  }
  return 'DefaultDetail'
}
