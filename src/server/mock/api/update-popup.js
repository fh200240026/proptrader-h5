import { mockAdapter } from '@/server/request/mock-adapter'

export default mockAdapter(
  '/${import.meta.env.VITE_API_PREFIX}/updatePopUp',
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
