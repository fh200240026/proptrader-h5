export function getMockResponse() {
  return {
    code: '0000',
    msg: 'SUCCESS',
    data: {
      banners: [
        {
          picUrl: 'https://example.com/banner1.jpg',
          jumpType: 'url',
          url: 'https://example.com/promotion1'
        },
        {
          picUrl: 'https://example.com/banner2.jpg',
          jumpType: 'url',
          url: 'https://example.com/promotion2'
        }
      ],
      msgs: ['Welcome to PropTrader!', 'Check out our latest promotions'],
      coupons: {
        type: 'referral',
        typeStr: 'Referral Coupon',
        discountRate: 20,
        expirationTime: '2024-12-31',
        accountSize: 5000,
        invitationLink: 'https://example.com/invite/abc123',
        referralNum: 2,
        loyaltyNum: 1,
        vipNum: 3
      }
    }
  }
}
