export function getMockResponse() {
  return {
    code: '0000',
    msg: 'SUCCESS',
    data: [
      {
        phone: '138****1234',
        userInviteState: 1, // 助力成功
        inviteTime: '2025-03-25'
      },
      {
        phone: '156****5678',
        userInviteState: 0, // 等待KYC
        inviteTime: '2025-03-24'
      },
      {
        phone: '177****9012',
        userInviteState: 1, // 助力成功
        inviteTime: '2025-03-23'
      }
    ]
  }
}
