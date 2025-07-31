import { apiAdapter } from '@/server/request/api-adapter'

// 获取 FAQ 列表数据
export const getFaqListApi = params => {
  return apiAdapter(
    `/${import.meta.env.VITE_API_PREFIX}/faqList`,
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
          content: formatContent(faq.content || '')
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

// 格式化内容，将换行符转换为HTML
const formatContent = content => {
  if (!content) return ''

  // 将换行符转换为<br>标签
  return content
    .replace(/\r\n/g, '<br>') // Windows换行符
    .replace(/\n/g, '<br>') // Unix换行符
    .replace(/\r/g, '<br>') // Mac换行符
}

// 获取 FAQ 统计数据
export const getFaqCountApi = () => {
  return apiAdapter(
    `/${import.meta.env.VITE_API_PREFIX}/faqData`,
    {
      method: 'GET'
    },
    {
      path: 'faq-list.js',
      delay: 300
    }
  ).then(response => ({
    data: transformCountApiData(response)
  }))
}

// 数据转换方法
const transformCountApiData = (response = {}) => {
  try {
    const { data = {} } = response

    return {
      unReadCount: data.unReadCount || 0,
      unTicketCount: data.unTicketCount || 0
    }
  } catch (error) {
    console.error('Error transforming FAQ list data:', error)
    return {
      unReadCount: 0,
      unTicketCount: 0
    }
  }
}
