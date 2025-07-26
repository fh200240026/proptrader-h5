import * as styleUtils from './style-utils'

// 模拟网络延迟
export const _delay = ms => new Promise(resolve => setTimeout(resolve, ms))

/**
 * 格式化金额
 * @param {number} value - 金额数值
 * @returns {string} 格式化后的金额字符串
 */
export const _formatMoney = value => {
  return `$${value.toLocaleString()}`
}

/**
 * 格式化百分比
 * @param {number} value - 百分比数值
 * @returns {string} 格式化后的百分比字符串
 */
export const _formatPercent = value => {
  return `${value}%`
}

/**
 * 格式化文本，替换模板中的占位符
 * @param {string} template - 包含占位符的模板字符串，如 'Hello {name}'
 * @param {Object} params - 包含替换值的对象，如 { name: 'World' }
 * @returns {string} 替换占位符后的文本
 * @example
 * _formatText('Error: {message}', { message: 'Not found' })
 * // 返回: 'Error: Not found'
 */
export const _formatText = (template, params = {}) => {
  return template.replace(/\{(\w+)\}/g, (match, key) => {
    return params[key] !== undefined ? params[key] : match
  })
}

// 格式化数字为千分位格式
export const _formatNumberWithCommas = number => {
  return new Intl.NumberFormat('en-US').format(Math.abs(number))
}

/**
 * 检查值是否为空（空字符串、null 或 undefined）
 * @param {*} val - 要检查的值
 * @returns {boolean} 如果值为空则返回 true，否则返回 false
 * @example
 * _isNothing('')        // 返回: true
 * _isNothing(null)      // 返回: true
 * _isNothing(undefined) // 返回: true
 * _isNothing(0)        // 返回: false
 * _isNothing('text')   // 返回: false
 */
export function _isNothing(val) {
  return ['', null, undefined].includes(val)
}

/**
 * 格式化日期时间字符串
 * @param {string} dateStr - 日期时间字符串 (YYYY-MM-DD HH:mm:ss)
 * @returns {string} - 格式化后的日期 (YYYY.MM.DD)
 */
export const _formatDateStr = dateStr => {
  if (!dateStr) return ''

  // 确保是字符串类型
  const dateString = String(dateStr)

  // 检查是否包含空格（日期时间格式）
  if (dateString.includes(' ')) {
    return dateString.split(' ')[0].replace(/-/g, '.')
  }

  // 如果只是日期格式，直接替换横线
  return dateString.replace(/-/g, '.')
}

// 获取url上某个参数
export const _getUrlParamValue = code => {
  return window.location.href.split(`${code}=`)[1]?.split?.('&')[0]?.split?.('#/')[0]
}

// 下载文件
export const _downloadFile = (url, fileName) => {
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.click()
}

/**
 * 检测当前设备是否为PC端
 * @returns {boolean} 是否为PC端设备
 */
export const _isPCDevice = () => {
  // 通过用户代理检测设备类型
  const userAgent = navigator.userAgent.toLowerCase()
  const mobile = /iphone|ipad|ipod|android|blackberry|mini|windows\sce|palm/i.test(userAgent)
  return !mobile
}

/**
 * 获取时区的时间
 * @param {*} i
 * @returns
 */
export function getLocalTime(i) {
  if (typeof i !== 'number') return

  var d = new Date()
  //得到1970年一月一日到现在的秒数
  var len = d.getTime()

  //本地时间与GMT时间的时间偏移差(注意：GMT这是UTC的民间名称。GMT=UTC）
  var offset = d.getTimezoneOffset() * 60000

  //得到现在的格林尼治时间
  var utcTime = len + offset

  return new Date(utcTime + 3600000 * i)
}

export { styleUtils }
