import { apiAdapter } from '@server/request/api-adapter'

/**
 * 获取弹窗数据
 * @returns {Promise<{
 *   code: string,
 *   msg: string,
 *   data: Array<{
 *     picUrl: string,
 *     type: number,
 *     link: string
 *   }>
 * }>}
 */
export async function getPopUpsApi() {
  return apiAdapter(
    '/${import.meta.env.VITE_API_PREFIX}/pop-ups',
    {
      method: 'GET'
    },
    {
      path: 'get-pop-ups.js',
      params: {},
      delay: 500 // 添加500ms延迟模拟网络请求
    }
  )
}
