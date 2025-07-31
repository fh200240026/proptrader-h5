import { apiAdapter } from '@server/request/api-adapter'

/**
 * 进入下一阶段
 * @param {Object} params - 请求参数
 * @param {string} params.login - 账户login
 * @returns {Promise}
 */
export async function nextLevelApi(params) {
  return apiAdapter(
    '/${import.meta.env.VITE_API_PREFIX}/nextLevel',
    {
      method: 'GET',
      params
    },
    {
      path: 'next-level.js',
      params,
      delay: 2000
    }
  )
}

/**
 * 评价
 * @param {Object} data - 请求参数
 * @param {string} data.ftmoChallengeOrderId - 挑战id
 * @param {string} data.login - 账户login
 * @param {string} data.score - 打分
 * @param {string} data.remark - 备注
 * @param {string} data.title - title
 * @param {string} data.date - 日期
 * @returns {Promise}
 */
export async function saveScoreApi(data) {
  return apiAdapter(
    '/${import.meta.env.VITE_API_PREFIX}/saveScore',
    {
      method: 'POST',
      data
    },
    {
      path: 'next-level.js',
      data,
      delay: 2000
    }
  )
}
