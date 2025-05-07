/**
 * Mock response for FTMO refresh API
 * @param {Object} params - Request parameters, e.g., { login: 'account_id' }
 * @returns {Promise<Object>} Mocked API response
 */
export function getMockResponse(params) {
  console.log('[Mock] refreshFtmoAccountApi called with params:', params)
  return Promise.resolve({
    code: '0000',
    msg: 'SUCCESS',
    data: {
      isInputWhatsapp: 0 // Example data from your API documentation
    },
    codeAndMsg: 'SUCCESS[0000]' // Example, adjust as needed
  })
}
