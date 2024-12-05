// 模拟获取个人基本信息的响应
export const getMockResponse = () => {
  return {
    code: '0000',
    msg: 'SUCCESS',
    data: {
      firstName: 'John',
      lastName: 'Doe',
      countryId: 1,
      country: 'China',
      nationalityCountryId: 1,
      nationalityCountry: 'China',
      phoneNumberCode: '+86',
      phone: '13800138000',
      birthday: '1990-01-01',
      sex: '男',
      type: '身份证',
      idCard: '110101199001011234',
      frontUrl: 'https://example.com/front.jpg',
      reverseUrl: 'https://example.com/reverse.jpg'
    }
  }
}
