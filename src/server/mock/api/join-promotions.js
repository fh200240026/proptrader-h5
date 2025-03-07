export function getMockResponse(params) {
  // 模拟成功和失败的场景
  const isSuccess = Math.random() > 0.3 // 70%概率成功

  if (isSuccess) {
    return {
      code: '0000',
      msg: 'SUCCESS',
      data: {
        ftmoPromotionsLogId: params.ftmoPromotionsLogId
      }
    }
  } else {
    return {
      code: '1001',
      msg: 'Collection failed, all coupons have been collected or the collection time has passed',
      data: null
    }
  }
}
