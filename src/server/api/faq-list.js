import { apiAdapter } from '@/server/request/api-adapter'

// 获取 FAQ 列表数据
export const getFaqListApi = params => {
  return apiAdapter(
    `/ftmo/faqList`,
    {
      method: 'GET',
      params
    },
    {
      path: 'faq-list.js',
      delay: 300
    }
  ).then(response => ({
    data: transformApiData(response)
  }))
}

// 数据转换方法
const transformApiData = (response = {}) => {
  try {
    const { data = [], pageCount = 0, dataCount = 0 } = response

    return {
      pageCount,
      dataCount,
      data: data.map(item => ({
        faqType: item.faqType || '',
        list: (item.list || []).map(faq => ({
          question: faq.question || '',
          content: faq.content || ''
        }))
      }))
    }
  } catch (error) {
    console.error('Error transforming FAQ list data:', error)
    return {
      pageCount: 0,
      dataCount: 0,
      data: []
    }
  }
}
