import { apiAdapter } from '@server/request/api-adapter'

/**
 * 更新个人基本信息
 * @param {Object} params - 更新的个人信息参数
 * @param {string} [params.firstName] - 客户的名字
 * @param {string} [params.lastName] - 客户的姓氏
 * @param {number} [params.sex] - 性别:0.男|Male,1.女|Female
 * @param {string} [params.birthday] - 出生年月日yyyy-MM-dd
 * @param {string} [params.phoneNumberCode] - 电话号码国际区号
 * @param {string} [params.phone] - 用户的电话号码
 * @param {number} [params.nationalityCountryId] - 国籍国家ID
 * @param {number} [params.type] - 类型:0.身份证|身份证,1.护照|护照
 * @param {string} [params.idCard] - 护照号or身份证号码
 * @param {string} [params.frontUrl] - 正面照片URL
 * @param {string} [params.reverseUrl] - 反面照片URL
 * @returns {Promise<Object>} 更新结果
 */
export async function updateBaseInfoApi(params) {
  return apiAdapter(
    '/user/home/updateBaseInfo',
    {
      method: 'POST',
      data: params
    },
    {
      path: 'update-base-info.js',
      params,
      delay: 1000
    }
  )
}
