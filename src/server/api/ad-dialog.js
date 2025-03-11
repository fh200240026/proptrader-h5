import { apiAdapter } from '@/server/request/api-adapter'

// 获取第一次进入弹窗当前价格
export const getFirstAdCurrentPriceApi = () => {
  return apiAdapter(
    `/user/home/baseInfo`,
    {
      method: 'GET'
    },
    {
      path: 'base-info.js',
      delay: 300
    }
  )
}
