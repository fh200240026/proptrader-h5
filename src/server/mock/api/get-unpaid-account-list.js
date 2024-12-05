import { PAY_STATE, PAY_STATE_TEXT } from '@/constants/enums'

export function getMockResponse() {
  return {
    code: '0000',
    msg: 'SUCCESS',
    pageCount: 1,
    dataCount: 2,
    data: [
      {
        id: 1,
        balance: 10000,
        proformaNo: '202411059',
        date: '2024-10-22 08:52:27',
        price: 68.6,
        orderAmount: 68.6,
        accountTypeStr: 'MT5',
        remainingSeconds: 3600,
        payState: PAY_STATE.WAITING,
        payStateStr: PAY_STATE_TEXT[PAY_STATE.WAITING]
      },
      {
        id: 2,
        balance: 10000,
        proformaNo: '202411059',
        date: '2024-10-22 08:52:27',
        price: 68.6,
        orderAmount: 68.6,
        accountTypeStr: 'MT5',
        remainingSeconds: 3600,
        payState: PAY_STATE.WAITING,
        payStateStr: PAY_STATE_TEXT[PAY_STATE.WAITING]
      }
    ]
  }
}
