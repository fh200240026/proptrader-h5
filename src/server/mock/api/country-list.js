import Mock from 'mockjs'

const Random = Mock.Random

// 预定义的国家数据
const predefinedCountries = [
  {
    id: '1',
    countryNameZh: '印度',
    countryNameEn: 'India',
    phoneNumberCode: '+91',
    countryCode: 'in',
    currency: 2,
    symbol: null,
    countryManagerId: null,
    createTime: '2024-05-25 17:12:06'
  },
  {
    id: '2',
    countryNameZh: '巴基斯坦',
    countryNameEn: 'Pakistan',
    phoneNumberCode: '+92',
    countryCode: 'pk',
    currency: 1,
    symbol: null,
    countryManagerId: null,
    createTime: '2024-05-25 17:12:26'
  },
  {
    id: '3',
    countryNameZh: '马来西亚',
    countryNameEn: 'Malaysia',
    phoneNumberCode: '+60',
    countryCode: 'my',
    currency: 3,
    symbol: null,
    countryManagerId: '1799831605187166210',
    createTime: '2024-05-25 17:13:08'
  }
]

// 国家数据映射
const countryMap = {
  China: '中国',
  USA: '美国',
  UK: '英国',
  Japan: '日本',
  Korea: '韩国',
  Russia: '俄罗斯',
  France: '法国',
  Germany: '德国',
  Italy: '意大利',
  Canada: '加拿大',
  Indonesia: '印度尼西亚',
  Singapore: '新加坡',
  Thailand: '泰国',
  Vietnam: '越南',
  Philippines: '菲律宾'
}

// 生成一个随机的国家数据
export const generateMockCountryList = (id, index) => {
  const countryNameEn = Random.pick(Object.keys(countryMap))
  const countryNameZh = countryMap[countryNameEn]
  const phoneNumberCode = `+${Random.integer(1, 999)}`
  const countryCode = countryNameEn.substring(0, 2).toLowerCase()
  const currency = Random.integer(1, 5)
  const countryManagerId = Random.id()
  const createTime = Random.datetime('yyyy-MM-dd HH:mm:ss')

  return {
    id: id || `1797293${Random.integer(866883547138, 999999999999)}`,
    countryNameZh,
    countryNameEn,
    phoneNumberCode,
    countryCode,
    currency: index < 5 ? currency : null,
    symbol: null,
    countryManagerId: index < 5 ? countryManagerId : null,
    createTime
  }
}

// 生成完整的国家列表响应数据
export const getMockResponse = () => ({
  code: '0000',
  msg: 'SUCCESS',
  data: [
    ...predefinedCountries,
    ...Array.from({ length: 15 }, (_, index) =>
      generateMockCountryList(null, index + predefinedCountries.length)
    )
  ]
})
