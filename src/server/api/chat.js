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
      params,
      useChatToken: true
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
      data: params,
      useChatToken: true
    },
    {
      path: 'chat.js',
      params,
      delay: 2000
    }
  )
}

/**
 * 发送AI客服
 * @param {Object} params - 请求参数
 * @returns {Promise}
 */
export async function sendAIIm(params) {
  return apiAdapter(
    '/user/im/sendV3',
    {
      method: 'POST',
      data: params,
      useChatToken: true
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
      data: params,
      useChatToken: true
    },
    {
      path: 'chat.js',
      params,
      delay: 2000
    }
  )
}

/**
 * 新评价
 * @param {Object} params - 请求参数
 * @returns {Promise}
 */
export async function conversationScoreV3(params) {
  return apiAdapter(
    '/user/im/conversationScoreV3',
    {
      method: 'POST',
      data: params,
      useChatToken: true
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
      params,
      useChatToken: true
    },
    {
      path: 'chat.js',
      params,
      delay: 2000
    }
  )
}

/**
 * 游客是否输入whatsapp
 * @param {Object} params - 请求参数
 * @returns {Promise}
 */
export async function isInputWhatsapp(params) {
  return apiAdapter(
    '/user/im/isInputWhatsapp',
    {
      method: 'GET',
      params,
      useChatToken: true
    },
    {
      path: 'chat.js',
      params,
      delay: 2000
    }
  )
}

/**
 * 关键字列表
 * @param {Object} params - 请求参数
 * @returns {Promise}
 */
export async function getCsKeywordVOList(params) {
  return apiAdapter(
    '/user/im/getCsKeywordVOList',
    {
      method: 'GET',
      params,
      useChatToken: true
    },
    {
      path: 'chat.js',
      params,
      delay: 2000
    }
  )
}

/**
 * 关键字问答列表
 * @param {Object} params - 请求参数
 * @returns {Promise}
 */
export async function getCsKeywordLogVOList(params) {
  return apiAdapter(
    '/user/im/getCsKeywordLogVOList',
    {
      method: 'GET',
      params,
      useChatToken: true
    },
    {
      path: 'chat.js',
      params,
      delay: 2000
    }
  )
}
