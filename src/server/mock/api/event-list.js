export function getMockResponse() {
  return {
    code: '0000',
    msg: 'SUCCESS',
    pageCount: 1,
    dataCount: 3,
    data: [
      {
        promotionsId: '12345678901234567890',
        promotionName: 'Invite Friends To Share Up To 80% Commission',
        promotionType: 0, // 营销活动
        balance: 10000, // 示例余额
        startTime: '2024-07-04 00:00:00',
        startTimeStr: '2024-07-04 00:00:00',
        endTime: '2024-07-10 23:59:59',
        endTimeStr: '2024-07-10 23:59:59',
        price: 199,
        picUrl:
          'https://images.unsplash.com/photo-1639762681057-408e52192e50?q=80&w=2832&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        content:
          '<h2>About the Program</h2><p>Invite your friends to join our platform and earn up to <strong>80% commission</strong> on their trading fees. This is a limited-time offer, so act fast!</p><h3>How it works:</h3><ul><li>Share your unique referral link.</li><li>Your friends sign up and start trading.</li><li>You earn commission on their activity.</li></ul><p><em>Note: Terms and conditions apply.</em></p>'
      },
      {
        promotionsId: '2',
        promotionName: 'New Year Special Coupon',
        promotionType: 1, // 优惠券活动
        ftmoCouponsTypeConfigId: 'coupon-id-456', // 示例优惠券ID
        startTime: '2024-01-01 00:00:00',
        startTimeStr: '2024-01-01 00:00:00',
        endTime: '2024-01-31 23:59:59',
        endTimeStr: '2024-01-31 23:59:59',
        price: 299,
        picUrl:
          'https://images.unsplash.com/photo-1641423914545-298a87c04111?q=80&w=2832&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        content: 'Start your trading journey with a special discount coupon!'
      },
      {
        promotionsId: '3',
        promotionName: 'Spring Festival Offer',
        promotionType: 0,
        balance: 25000,
        startTime: '2024-02-01 00:00:00',
        startTimeStr: '2024-02-01 00:00:00',
        endTime: '2024-02-29 23:59:59',
        endTimeStr: '2024-02-29 23:59:59',
        price: 399,
        picUrl:
          'https://images.unsplash.com/photo-1642142426804-83b6c6943714?q=80&w=2832&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        content: 'Exclusive spring festival trading packages!'
      }
    ]
  }
}
