export default {
  '/vebson/${import.meta.env.VITE_API_PREFIX}/resetAccount': function (req) {
    return {
      code: '0000',
      msg: 'SUCCESS',
      data: {
        ftmoChallengeOrderId: 123456,
        proformaNo: 'RESET-' + Date.now(),
        balance: 100000,
        accountType: 1,
        price: 12.88,
        challengeType: 2
      }
    }
  }
}
