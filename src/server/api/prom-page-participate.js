import { apiAdapter } from '@/server/request/api-adapter'
import { API_PREFIX } from '@/config'

/**
 * 获取活动页参与人数、提现总额等数据
 * @param {Object} params
 * @param {string} params.variable - 变量参数
 * @returns {Promise}
 */
export const getPromPageParticipateApi = params => {
  return apiAdapter(
    `/${API_PREFIX}/getPromPageParticipateVO`,
    {
      method: 'GET'
    },
    {
      path: 'prom-page-participate.js',
      delay: 300
    }
  ).then(response => {
    // 模拟数据 - 后续删除
    const mockData = getMockData()

    return {
      participatorCount: response.data?.participatorCount || mockData.participatorCount,
      withdrawAmount: response.data?.withdrawAmount || mockData.withdrawAmount,
      isParticipate: response.data?.isParticipate || mockData.isParticipate,
      marqueeDataList: transformMarqueeData(
        response.data?.marqueeDataList || mockData.marqueeDataList
      ),
      commentList: transformCommentData(response.data?.commentList)
    }
  })
}

// 跑马灯数据转换方法
const transformMarqueeData = (data = []) => {
  try {
    return data
      .filter(item => item.type === 1) // 只返回 type 为 1 的数据（提现类型）
      .map(item => ({
        userName: item.userName || '',
        eventValue: item.eventValue || '',
        createTime: item.createTime || '',
        type: item.type || 0, // 1-提现 2-免费账户领取
        // 格式化显示文本
        displayText: formatMarqueeText(item)
      }))
  } catch (error) {
    console.error('Error transforming marquee data:', error)
    return []
  }
}

// 评论数据转换方法
const transformCommentData = (data = []) => {
  try {
    return data.map(item => {
      const name = item.name || ''
      const dataContent = item.dataContent || ''

      return {
        name,
        countryCode: item.countryCode || '',
        payout: item.payout || 0,
        picUrl: item.picUrl || '',
        videoUrl: item.videoUrl || '',
        score: item.score || 5,
        dataContent,
        socialMediaLogo: item.socialMediaLogo || '',
        // 处理后的数据
        processedContent: getProcessedContent(dataContent),
        initials: getInitials(name),
        avatarColor: getRandomLightColor()
      }
    })
  } catch (error) {
    console.error('Error transforming comment data:', error)
    return []
  }
}

// 模拟数据生成函数 - 后续删除
const getMockData = () => {
  return {
    participatorCount: 4514,
    withdrawAmount: 3088.5,
    isParticipate: false,
    marqueeDataList: [
      {
        userName: 'Alex Johnson',
        eventValue: '125.50',
        createTime: '2024-12-19 14:30',
        type: 1
      },
      {
        userName: 'Sarah Chen',
        eventValue: '',
        createTime: '2024-12-19 13:45',
        type: 2
      },
      {
        userName: 'Mike Wilson',
        eventValue: '89.25',
        createTime: '2024-12-19 12:15',
        type: 1
      },
      {
        userName: 'Emma Davis',
        eventValue: '',
        createTime: '2024-12-19 11:30',
        type: 2
      },
      {
        userName: 'David Brown',
        eventValue: '256.75',
        createTime: '2024-12-19 10:45',
        type: 1
      }
    ],
    commentList: [
      {
        name: 'John Smith',
        countryCode: 'US',
        payout: 1250.0,
        picUrl: '',
        videoUrl: '',
        score: 5,
        dataContent: 'Chowdeck is the best Nigerian mobile app I have ever used. Yes, quote me.',
        socialMediaLogo: ''
      },
      {
        name: 'Maria Garcia',
        countryCode: 'ES',
        payout: 875.5,
        picUrl: '',
        videoUrl: '',
        score: 4,
        dataContent:
          'Amazing trading platform! The user interface is intuitive and the execution is lightning fast. Highly recommended for serious traders.',
        socialMediaLogo: ''
      },
      {
        name: 'Zhang Wei',
        countryCode: 'CN',
        payout: 2100.25,
        picUrl: '',
        videoUrl: '',
        score: 5,
        dataContent:
          'Best prop trading platform I have used so far. The challenge process is fair and transparent.',
        socialMediaLogo: ''
      },
      {
        name: 'Sophie Martin',
        countryCode: 'FR',
        payout: 650.0,
        picUrl: '',
        videoUrl: '',
        score: 4,
        dataContent:
          'Great experience with the free challenge. The support team is very responsive and helpful.',
        socialMediaLogo: ''
      },
      {
        name: 'Ahmed Hassan',
        countryCode: 'EG',
        payout: 1500.75,
        picUrl: '',
        videoUrl: '',
        score: 5,
        dataContent:
          'Professional platform with excellent risk management tools. Passed my challenge on the first try!',
        socialMediaLogo: ''
      }
    ]
  }
}

// 格式化跑马灯显示文本
const formatMarqueeText = item => {
  const { userName, eventValue, createTime, type } = item
  const actionText = type === 1 ? 'Successfully won' : 'Successfully registered'
  const timeStr = createTime ? ` on ${createTime}` : ''

  if (type === 1) {
    // 提现类型：显示提现金额
    return `🎉 ${userName} ${actionText} $${eventValue}${timeStr}`
  } else {
    // 注册类型
    return `🎉 ${userName} ${actionText}${timeStr}`
  }
}

// 处理评论内容
const getProcessedContent = content => {
  if (!content) return ''
  // 如果包含 ||，则取后面的部分
  const parts = content.split('||')
  return parts.length > 1 ? parts[1].trim() : content
}

// 获取用户名缩写
const getInitials = name => {
  if (!name) return ''
  const nameParts = name.split(' ').filter(Boolean)
  if (nameParts.length === 1) {
    return nameParts[0].charAt(0).toUpperCase()
  }
  if (nameParts.length > 1) {
    return (nameParts[0].charAt(0) + nameParts[nameParts.length - 1].charAt(0)).toUpperCase()
  }
  return ''
}

// 生成随机浅色背景
const getRandomLightColor = () => {
  const h = Math.floor(Math.random() * 360)
  const s = Math.floor(Math.random() * 30) + 70 // Saturation between 70% and 100%
  const l = Math.floor(Math.random() * 10) + 85 // Lightness between 85% and 95%
  const textColor = l > 90 ? '#555555' : '#333333'
  return {
    backgroundColor: `hsl(${h}, ${s}%, ${l}%)`,
    textColor: textColor
  }
}
