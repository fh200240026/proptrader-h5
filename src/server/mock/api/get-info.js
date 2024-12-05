// 模拟获取个人信息的响应
export const getMockResponse = () => {
  return {
    code: '0000',
    msg: 'SUCCESS',
    data: {
      email: 'test@example.com',
      phone: '13800138000',
      nationalityCountry: 'China',
      country: 'China',
      birthday: '1990-01-01',
      sex: '男',
      type: '身份证',
      idCard: '110101199001011234',
      frontUrl: 'https://example.com/front.jpg',
      reverseUrl: 'https://example.com/reverse.jpg',
      sexStr: '男'
    }
  }
}
