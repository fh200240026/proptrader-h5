import { apiAdapter } from '@server/request/api-adapter'

/**
 * 获取国家列表
 * @returns {Promise}
 */
export async function getCountryListApi() {
  return apiAdapter(
    '/countryList',
    {
      method: 'GET'
    },
    {
      path: 'country-list.js'
    }
  )
}

/**
 * 将 API 返回的国家数据转换为下拉列表选项格式
 * @param {Array} data - API 返回的国家数据数组
 * @returns {Array} 转换后的下拉列表选项数组
 */
export function transformCountryOptions(data = []) {
  try {
    if (!Array.isArray(data)) {
      throw new TypeError('Expected an array')
    }
    return data.map(item => ({
      text: item.countryNameEn,
      value: item.id,
      dialCode: item.phoneNumberCode,
      whatsappRegister: item.whatsappRegister,
      registerType: item.registerType,
      countryCode: item.countryCode,
      selectedState: item.selectedState,
      phoneNumberLength: item.phoneNumberLength
    }))
  } catch (error) {
    console.error('transformCountryOptions error: ', error)
    return []
  }
}

/**
 * 获取国家列表并转换为下拉列表选项
 * @returns {Promise<Array>} 转换后的下拉列表选项数组
 */
export async function getCountryListOptionsApi() {
  const result = await getCountryListApi()
  console.log('result:getCountryList:getCountryListOptionsApi ', result?.data)
  return transformCountryOptions(result?.data)
}
