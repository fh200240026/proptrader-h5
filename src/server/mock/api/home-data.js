// 模拟首页详细数据成功响应
export const mockHomeDataResponse = {
  code: '0000',
  msg: 'SUCCESS',
  data: {
    headData: [
      {
        name: '张三',
        countryCode: 'CN',
        payout: 5000,
        picUrl: 'https://randomuser.me/api/portraits/men/1.jpg',
        videoUrl: '',
        score: 4.8,
        dataContent: '专业交易员'
      },
      {
        name: 'John',
        countryCode: 'US',
        payout: 7500,
        picUrl: 'https://randomuser.me/api/portraits/men/2.jpg',
        videoUrl: '',
        score: 4.7,
        dataContent: 'Professional Trader'
      },
      {
        name: 'Maria',
        countryCode: 'ES',
        payout: 6200,
        picUrl: 'https://randomuser.me/api/portraits/women/3.jpg',
        videoUrl: '',
        score: 4.9,
        dataContent: 'Trader Profesional'
      },
      {
        name: '李四',
        countryCode: 'CN',
        payout: 5800,
        picUrl: 'https://randomuser.me/api/portraits/men/4.jpg',
        videoUrl: '',
        score: 4.6,
        dataContent: '资深交易员'
      },
      {
        name: 'Sophie',
        countryCode: 'FR',
        payout: 6800,
        picUrl: 'https://randomuser.me/api/portraits/women/5.jpg',
        videoUrl: '',
        score: 4.7,
        dataContent: 'Trader Professionnel'
      },
      {
        name: 'Hans',
        countryCode: 'DE',
        payout: 7100,
        picUrl: 'https://randomuser.me/api/portraits/men/6.jpg',
        videoUrl: '',
        score: 4.8,
        dataContent: 'Professioneller Händler'
      },
      {
        name: 'Anna',
        countryCode: 'RU',
        payout: 5500,
        picUrl: 'https://randomuser.me/api/portraits/women/7.jpg',
        videoUrl: '',
        score: 4.5,
        dataContent: 'Профессиональный трейдер'
      },
      {
        name: 'Ravi',
        countryCode: 'IN',
        payout: 4900,
        picUrl: 'https://randomuser.me/api/portraits/men/8.jpg',
        videoUrl: '',
        score: 4.6,
        dataContent: 'Professional Trader'
      },
      {
        name: 'Yuki',
        countryCode: 'JP',
        payout: 6500,
        picUrl: 'https://randomuser.me/api/portraits/women/9.jpg',
        videoUrl: '',
        score: 4.7,
        dataContent: 'プロのトレーダー'
      }
    ],
    videoData: [
      {
        name: '交易技巧教学',
        countryCode: 'CN',
        payout: 0,
        picUrl: 'https://example.com/thumbnail1.jpg',
        videoUrl: 'https://example.com/video1.mp4',
        score: 4.8,
        dataContent: '学习专业交易技巧'
      },
      {
        name: 'Trading Strategy Guide',
        countryCode: 'US',
        payout: 0,
        picUrl: 'https://example.com/thumbnail2.jpg',
        videoUrl: 'https://example.com/video2.mp4',
        score: 4.7,
        dataContent: 'Learn professional trading strategies'
      }
    ],
    productData: [
      {
        name: '账户挑战赛',
        countryCode: '',
        payout: 10000,
        picUrl: 'https://example.com/product1.jpg',
        videoUrl: '',
        score: 4.9,
        dataContent: '参加我们的账户挑战赛，赢取高额奖金'
      },
      {
        name: 'Prop Trading Account',
        countryCode: '',
        payout: 25000,
        picUrl: 'https://example.com/product2.jpg',
        videoUrl: '',
        score: 4.8,
        dataContent: 'Start trading with our professional prop accounts'
      }
    ],
    evaluateData: [
      {
        name: '王五',
        countryCode: 'CN',
        payout: 8000,
        picUrl: 'https://randomuser.me/api/portraits/men/11.jpg',
        videoUrl: '',
        score: 5.0,
        dataContent: '平台非常专业，收益很稳定！'
      },
      {
        name: 'Emma',
        countryCode: 'GB',
        payout: 9500,
        picUrl: 'https://randomuser.me/api/portraits/women/12.jpg',
        videoUrl: '',
        score: 4.9,
        dataContent: 'Excellent platform, very professional support team!'
      }
    ],
    payoutData: [
      {
        name: 'Folasade Daini',
        countryCode: 'NG',
        payout: 22118,
        payoutTime: '3 hour',
        picUrl: 'https://randomuser.me/api/portraits/women/1.jpg'
      },
      {
        name: 'Michael Johnson',
        countryCode: 'US',
        payout: 15000,
        payoutTime: '5 hour',
        picUrl: 'https://randomuser.me/api/portraits/men/2.jpg'
      },
      {
        name: 'Isabella Rodriguez',
        countryCode: 'ES',
        payout: 18500,
        payoutTime: '2 hour',
        picUrl: 'https://randomuser.me/api/portraits/women/3.jpg'
      },
      {
        name: 'David Kim',
        countryCode: 'KR',
        payout: 25000,
        payoutTime: '1 hour',
        picUrl: 'https://randomuser.me/api/portraits/men/4.jpg'
      },
      {
        name: 'Emma Thompson',
        countryCode: 'GB',
        payout: 19750,
        payoutTime: '4 hour',
        picUrl: 'https://randomuser.me/api/portraits/women/5.jpg'
      }
    ],
    pcVideoData: [
      {
        name: null,
        countryCode: null,
        payout: null,
        picUrl: 'https://v-prop.s3.us-east-1.amazonaws.com/20250722060028098WO1TKJ.jpg',
        videoUrl: 'https://www.youtube.com/watch?v=n2HQaFOPGIM',
        score: null,
        dataContent: null,
        socialMediaLogo: null
      },
      {
        name: null,
        countryCode: null,
        payout: null,
        picUrl: 'https://v-prop.s3.us-east-1.amazonaws.com/20250722060433996NJG0F7.png',
        videoUrl: 'https://www.youtube.com/watch?v=xHlpNk6Iq4A',
        score: null,
        dataContent: null,
        socialMediaLogo: null
      }
    ],
    socialMediaData: [
      {
        type: 0,
        link: 'https://x.com/vproptrader?s=21'
      },
      {
        type: 1,
        link: 'https://discord.com/invite/NpWvYeHCDG'
      },
      {
        type: 2,
        link: 'https://www.facebook.com/people/VProp-Trader/61576271160852/'
      },
      {
        type: 3,
        link: 'https://www.instagram.com/vproptrader/'
      },
      {
        type: 4,
        link: 'https://www.tiktok.com/@vproptraders'
      },
      {
        type: 5,
        link: 'https://www.linkedin.com/in/v-prop-trader-443564367/'
      },
      {
        type: 6,
        link: 'https://www.youtube.com/@Vproptrader'
      }
    ]
  }
}

// 模拟首页数据失败响应
export const mockHomeDataErrorResponse = {
  code: '9999',
  msg: 'Failed to get home data',
  data: null
}

/**
 * 模拟获取首页详细数据
 * @returns {Promise}
 */
export async function getHomeData() {
  return mockHomeDataResponse
}

// 生成响应数据
export const getMockResponse = () => {
  return getHomeData()
}
