import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'

/**
 * 获取促销活动详情
 * @param {Object} params
 * @param {number} params.promotionsId - 活动ID
 * @returns {Promise}
 */
export const getEventDetailApi = params => {
  return apiAdapter(
    `/${API_PREFIX}/eventDetail`,
    {
      method: 'GET',
      params
    },
    {
      path: 'event-detail.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response.data)
  }))
}

// 数据转换方法
const transformApiData = (data = {}) => {
  try {
    return {
      promotionsId: String(data.promotionsId || ''),
      promotionName: data.promotionName || '',
      startTime: data.startTime || '',
      startTimeStr: data.startTimeStr || '',
      endTime: data.endTime || '',
      endTimeStr: data.endTimeStr || '',
      balance: data.balance || 0,
      picUrl: data.picUrl || '',
      coverUrl: data.coverUrl || '',
      content: data.content || '',
      // 横幅内容
      bannerContent: data.bannerContent || '',
      promotionType: data.promotionType ?? 0, // 活动类型：0-营销活动，1-优惠券活动
      durationType: data.durationType ?? 0, // 活动时长类型：0-时间段，1-每周几
      weekDays: data.weekDays || '', // 活动时间：每周几（逗号分隔）
      ftmoCouponsTypeConfigId: data.ftmoCouponsTypeConfigId || null, // 优惠券ID
      isParticipate: data.isParticipate ?? 0, // 是否参加：0-没参与，1-已参与
      // 权重，越大越靠前
      weight: Number.isFinite(data.weight)
        ? data.weight
        : Number.parseInt?.(data.weight, 10) || parseInt(data.weight, 10) || 0
    }
  } catch (error) {
    console.error('Error transforming event detail data:', error)
    return {
      promotionsId: '',
      promotionName: '',
      startTime: '',
      startTimeStr: '',
      endTime: '',
      endTimeStr: '',
      balance: 0,
      picUrl: '',
      coverUrl: '',
      content: '',
      bannerContent: '',
      promotionType: 0,
      durationType: 0,
      weekDays: '',
      ftmoCouponsTypeConfigId: null,
      isParticipate: 0,
      weight: 0
    }
  }
}
