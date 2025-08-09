import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'

/**
 * 获取促销活动列表
 * @param {Object} params
 * @param {number} params.page - 页码
 * @param {number} params.limit - 每页条数
 * @returns {Promise}
 */
export const getEventListApi = params => {
  return apiAdapter(
    `/${API_PREFIX}/eventList`,
    {
      method: 'GET',
      params
    },
    {
      path: 'event-list.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response.data),
    pageCount: response.pageCount,
    dataCount: response.dataCount
  }))
}

// 数据转换方法
const transformApiData = (data = []) => {
  try {
    return data.map(item => ({
      promotionsId: String(item.promotionsId),
      promotionName: item.promotionName || '',
      startTime: item.startTime || '',
      startTimeStr: item.startTimeStr || '',
      endTime: item.endTime || '',
      endTimeStr: item.endTimeStr || '',
      balance: item.balance || 0,
      picUrl: item.picUrl || '',
      coverUrl: item.coverUrl || '',
      content: item.content || '',
      // 新增：横幅内容
      bannerContent: item.bannerContent || '',
      promotionType: item.promotionType ?? 0, // 活动类型：0-营销活动，1-优惠券活动
      durationType: item.durationType ?? 0, // 活动时长类型：0-时间段，1-每周几
      weekDays: item.weekDays || '', // 活动时间：每周几（逗号分隔）
      ftmoCouponsTypeConfigId: item.ftmoCouponsTypeConfigId || null, // 优惠券ID
      isParticipate: item.isParticipate ?? 0, // 是否参加
      // 新增：权重，越大越靠前
      weight: Number.isFinite(item.weight)
        ? item.weight
        : Number.parseInt?.(item.weight, 10) || parseInt(item.weight, 10) || 0
    }))
  } catch (error) {
    console.error('Error transforming event list data:', error)
    return []
  }
}
