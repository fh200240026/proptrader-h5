import { mockAdapter } from '@/server/request/mock-adapter'

export default mockAdapter(
  '/ftmo/updatePopUp',
  'post',
  () => {
    return {
      code: '0000',
      msg: 'SUCCESS',
      data: {},
      codeAndMsg: ''
    }
  },
  {
    path: 'update-popup.js'
  }
)
