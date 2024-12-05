export default {
  code: '0000',
  msg: 'SUCCESS',
  pageCount: 1,
  dataCount: 2,
  data: [
    {
      id: 1,
      type: '打折券',
      typeStr: '打折券',
      discountRate: 0.8,
      state: '有效',
      stateStr: '有效',
      expirationTime: '2024-12-31 23:59:59',
      accountSize: 100000,
      overlayState: '是',
      overlayStateStr: '是'
    },
    {
      id: 2,
      type: '免费券',
      typeStr: '免费券',
      discountRate: 1,
      state: '已使用',
      stateStr: '已使用',
      expirationTime: '2024-12-31 23:59:59',
      accountSize: 50000,
      overlayState: '否',
      overlayStateStr: '否'
    }
  ]
}
