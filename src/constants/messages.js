export const MESSAGES = {
  // 错误提示
  ERROR: {
    REQUIRED: {
      EMAIL: 'Please input your email!',
      WHATSAPP: 'Please input your whatsapp!',
      PHONE: 'Please input your phone number!',
      PASSWORD: 'Please input your password!',
      VERIFICATION_CODE: 'Please enter verification code'
    },
    INVALID: {
      EMAIL: 'Please input a valid email!',
      PHONE: 'Please input a valid phone number!',
      PASSWORD: 'Password must be at least 6 characters!'
    },
    AUTH: {
      EMAIL: 'Invalid email or password!',
      PHONE: 'Invalid phone number or password!'
    },
    COMMON: 'Login failed',
    SEND_CODE: 'Failed to send code',
    REGISTER: 'Registration failed',
    RESET_PASSWORD: 'Failed to reset password'
  },
  // 成功提示
  SUCCESS: {
    LOGIN: 'Login successful',
    REGISTER: 'Registration successful',
    SEND_CODE: 'Verification code sent',
    RESET_PASSWORD: 'Password reset successful'
  }
}
