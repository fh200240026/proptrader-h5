import { apiAdapter } from '@server/request/api-adapter'

/**
 * 上传文件
 * @param {FormData} formData - 包含文件的表单数据
 * @returns {Promise<string>} 上传后的文件链接
 */
export async function uploadFileApi(formData) {
  return apiAdapter(
    '/uploadFile',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'multipart/form-data'
      },
      data: formData
    },
    {
      path: 'upload-file.js',
      params: formData,
      delay: 1000
    }
  )
}
