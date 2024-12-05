// 模拟用户数据
export const mockUsers = [
  {
    id: 1,
    email: 'test@example.com',
    password: '123456',
    country: 'United States',
    phone: '+1 234 567 8900'
  }
]

// 模拟验证码数据
export const mockVerificationCodes = new Map()

// 模拟注册响应
export const mockRegisterResponse = {
  code: 200,
  data: {
    token: 'mock_token_12345',
    user: {
      id: 2,
      email: '',
      country: '',
      phone: ''
    }
  },
  message: 'Registration successful'
}

// 模拟发送验证码响应
export const mockSendCodeResponse = {
  code: 200,
  data: {
    expireTime: Date.now() + 5 * 60 * 1000 // 5分钟后过期
  },
  message: 'Verification code sent successfully'
}

// 模拟验证码验证响应
export const mockVerifyCodeResponse = {
  code: 200,
  data: {
    verified: true
  },
  message: 'Code verified successfully'
}
