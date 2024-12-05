export function getMockResponse() {
  return {
    code: '0000',
    msg: 'SUCCESS',
    pageCount: 1,
    dataCount: 3,
    data: [
      {
        promotionName: 'Black Friday Sale',
        startTime: '2024-01-01 00:00:00',
        startTimeStr: '2024-01-01 00:00:00',
        endTime: '2024-01-31 23:59:59',
        endTimeStr: '2024-01-31 23:59:59',
        price: 199,
        picUrl: 'https://example.com/promotion1.jpg',
        content: 'Get 50% off on all trading accounts!'
      },
      {
        promotionName: 'New Year Special',
        startTime: '2024-01-01 00:00:00',
        startTimeStr: '2024-01-01 00:00:00',
        endTime: '2024-01-31 23:59:59',
        endTimeStr: '2024-01-31 23:59:59',
        price: 299,
        picUrl: 'https://example.com/promotion2.jpg',
        content: 'Start your trading journey with special discounts!'
      },
      {
        promotionName: 'Spring Festival Offer',
        startTime: '2024-02-01 00:00:00',
        startTimeStr: '2024-02-01 00:00:00',
        endTime: '2024-02-29 23:59:59',
        endTimeStr: '2024-02-29 23:59:59',
        price: 399,
        picUrl: 'https://example.com/promotion3.jpg',
        content: 'Exclusive spring festival trading packages!'
      }
    ]
  }
}
