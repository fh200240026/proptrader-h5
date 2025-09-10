// 货币单位映射
export const CURRENCY_UNITS = {
  0: 'USDT-TRC20', // USDT
  1: 'PKR', // 巴基斯坦卢比
  2: 'INR', // 印度卢比
  3: 'MYR', // 马来西亚林吉特
  4: 'IDR', // 印尼盾
  5: 'VND', // 越南盾
  6: 'NGN', // 尼日利亚奈拉
  7: 'USD', // Perfect Money
  8: 'USD', // VISA
  11: 'THB', // 泰铢
  16: 'PHP', // 菲律宾比索
  17: 'MXN', // 墨西哥比索
  18: 'GHS', // 加纳塞地
  19: 'ETB', // 埃塞奥比亚比塞
  99: 'USD' // Local Transfer
}

// 获取货币单位的辅助函数
export const getCurrencyUnit = currencyType => {
  return CURRENCY_UNITS[currencyType] || 'USD'
}
