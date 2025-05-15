/**
 * 将数字或带px的字符串转换为vw单位
 * @param {Number|String} value - 要转换的值，可以是数字或者带px的字符串
 * @param {Number} designWidth - 设计稿基准宽度，默认375px
 * @returns {String} 转换后的vw单位值
 */
export const convertToVw = (value, designWidth = 375) => {
  if (typeof value === 'number') {
    const vwValue = (value / designWidth) * 100
    return `${vwValue}vw`
  } else if (typeof value === 'string' && value.includes('px')) {
    const numValue = parseFloat(value)
    const vwValue = (numValue / designWidth) * 100
    return `${vwValue}vw`
  }
  return value
}
