import { apiAdapter } from '@server/request/api-adapter'

/**
 * 获取消息
 * @param {Object} params - 请求参数
 * @returns {Promise}
 */
export async function getMessageList(params) {
  return apiAdapter(
    '/user/im/messageList',
    {
      method: 'GET',
      params
    },
    {
      path: 'chat.js',
      params,
      delay: 2000
    }
  )
}

/**
 * 发送
 * @param {Object} params - 请求参数
 * @returns {Promise}
 */
export async function sendIm(params) {
  return apiAdapter(
    '/user/im/sendV2',
    {
      method: 'POST',
      data: params
    },
    {
      path: 'chat.js',
      params,
      delay: 2000
    }
  )
}

/**
 * 评价
 * @param {Object} params - 请求参数
 * @returns {Promise}
 */
export async function conversationScore(params) {
  return apiAdapter(
    '/user/im/conversationScore',
    {
      method: 'POST',
      data: params
    },
    {
      path: 'chat.js',
      params,
      delay: 2000
    }
  )
}

/**
 * 更新已读
 * @param {Object} params - 请求参数
 * @returns {Promise}
 */
export async function updateReadStatus(params) {
  return apiAdapter(
    '/user/im/update-read-status',
    {
      method: 'GET',
      params
    },
    {
      path: 'chat.js',
      params,
      delay: 2000
    }
  )
}
