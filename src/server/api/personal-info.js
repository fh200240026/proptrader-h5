import { apiAdapter } from '@/server/request/api-adapter'

// 获取个人信息
export const getPersonalInfoApi = () => {
  return apiAdapter(
    `/vebson/getInfo`,
    {
      method: 'GET',
      headers: {
        'Accept-Language': 'zh-CN'
      }
    },
    {
      path: 'personal-info.js',
      delay: 300
    }
  ).then(response => ({
    data: transformPersonalInfoData(response.data)
  }))
}

// 数据转换方法
const transformPersonalInfoData = (data = {}) => {
  try {
    if (!data) {
      return null
    }

    return {
      email: data.email,
      phone: data.phone,
      nationalityCountry: data.nationalityCountry,
      country: data.country,
      birthday: data.birthday,
      sex: data.sex,
      type: data.type,
      idCard: data.idCard,
      frontUrl: data.frontUrl,
      reverseUrl: data.reverseUrl,
      sexStr: data.sexStr
    }
  } catch (error) {
    console.error('Error transforming personal info data:', error)
    return null
  }
}
