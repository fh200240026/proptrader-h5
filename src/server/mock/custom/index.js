import request from '../../request'
import {
  mockRegisterResponse,
  mockSendCodeResponse,
  mockVerifyCodeResponse,
  mockVerificationCodes
} from './user'

// 模拟网络延迟
const delay = ms => new Promise(resolve => setTimeout(resolve, ms))

// 模拟用户数据
export const mockUsers = [
  {
    id: 1,
    email: 'test@example.com',
    phone: '13800138000',
    password: '123456',
    country: 'CN'
  }
]

// 模拟登录响应
export const mockLoginResponse = {
  code: 200,
  data: {
    token: 'mock_login_token_12345',
    user: {
      id: 1,
      email: '',
      country: '',
      phone: ''
    }
  },
  message: 'Login successful'
}

// 模拟重置密码响应
export const mockResetPasswordResponse = {
  code: 200,
  message: 'Password reset successful'
}

/**
 * 注册
 * @param {Object} data
 * @returns {Promise}
 */
export async function register(data) {
  // 模拟 API 调用
  await delay(1000)
  mockRegisterResponse.data.user = {
    ...mockRegisterResponse.data.user,
    email: data.email,
    country: data.country,
    phone: data.phone
  }
  return mockRegisterResponse
}

/**
 * 发送验证码
 * @param {string} email
 * @returns {Promise}
 */
export async function sendVerificationCode(email) {
  await delay(1000)
  // 生成6位随机验证码
  const code = Math.floor(100000 + Math.random() * 900000).toString()
  mockVerificationCodes.set(email, {
    code,
    expireTime: Date.now() + 5 * 60 * 1000 // 5分钟后过期
  })
  console.log('Verification code for', email, ':', code) // 在实际项目中应该删除这行
  return mockSendCodeResponse
}

/**
 * 验证验证码
 * @param {string} email
 * @param {string} code
 * @returns {Promise}
 */
export async function verifyCode(email, code) {
  await delay(1000)
  const storedData = mockVerificationCodes.get(email)

  if (!storedData) {
    return {
      code: 400,
      message: 'No verification code found'
    }
  }

  if (Date.now() > storedData.expireTime) {
    mockVerificationCodes.delete(email)
    return {
      code: 400,
      message: 'Verification code expired'
    }
  }

  if (storedData.code !== code) {
    return {
      code: 400,
      message: 'Invalid verification code'
    }
  }

  mockVerificationCodes.delete(email)
  return mockVerifyCodeResponse
}

/**
 * 获取国家列表
 * @returns {Promise}
 */
export async function getCountries() {
  await delay(500)
  return {
    code: 200,
    data: [
      { text: 'United States', value: 'US' },
      { text: 'China', value: 'CN' },
      { text: 'Japan', value: 'JP' },
      { text: 'United Kingdom', value: 'UK' },
      { text: 'Germany', value: 'DE' },
      { text: 'France', value: 'FR' },
      { text: 'Italy', value: 'IT' },
      { text: 'Canada', value: 'CA' },
      { text: 'Australia', value: 'AU' },
      { text: 'Russia', value: 'RU' }
    ],
    message: 'Success'
  }
}

/**
 * 登录
 * @param {Object} data
 * @returns {Promise}
 */
export async function login(data) {
  await delay(1000)
  const user = mockUsers.find(u => u.email === data.email)

  if (!user || user.password !== data.password) {
    return {
      code: 401,
      message: 'Invalid email or password'
    }
  }

  mockLoginResponse.data.user = {
    ...mockLoginResponse.data.user,
    email: user.email,
    country: user.country,
    phone: user.phone
  }

  return mockLoginResponse
}

/**
 * 重置密码
 * @param {Object} data
 * @returns {Promise}
 */
export async function resetPassword(data) {
  await delay(1000)

  // 验证验证码
  const verifyResult = await verifyCode(data.email, data.verificationCode)
  if (verifyResult.code !== 200) {
    return verifyResult
  }

  // 更新用户密码
  const user = mockUsers.find(u => u.email === data.email)
  if (!user) {
    return {
      code: 404,
      message: 'User not found'
    }
  }

  user.password = data.newPassword
  return mockResetPasswordResponse
}
