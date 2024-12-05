import { apiAdapter } from '@/server/request/api-adapter'

// 获取个人信息
export const getInfoApi = () => {
  return apiAdapter(
    `/getInfo`,
    {
      method: 'GET'
    },
    {
      path: 'get-info.js',
      delay: 300
    }
  ).then(response => ({
    data: transformInfoData(response.data)
  }))
}

// 数据转换方法
const transformInfoData = (data = {}) => {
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
    console.error('Error transforming info data:', error)
    return null
  }
}
