import { apiAdapter } from '@/server/request/api-adapter'

// 获取个人基本信息
export const getBaseInfoApi = () => {
  return apiAdapter(
    `/user/home/baseInfo`,
    {
      method: 'GET'
    },
    {
      path: 'base-info.js',
      delay: 300
    }
  )
}

// 数据转换方法
export const transformBaseInfoData = (data = {}) => {
  try {
    if (!data) {
      return null
    }

    return {
      firstName: data.firstName,
      lastName: data.lastName,
      countryId: data.countryId,
      country: data.country,
      nationalityCountryId: data.nationalityCountryId,
      nationalityCountry: data.nationalityCountry,
      phoneNumberCode: data.phoneNumberCode,
      phone: data.phone,
      birthday: data.birthday,
      sex: data.sex,
      type: data.type,
      idCard: data.idCard,
      frontUrl: data.frontUrl,
      reverseUrl: data.reverseUrl
    }
  } catch (error) {
    console.error('Error transforming base info data:', error)
    return null
  }
}
