// 生成随机用户名
const randomName = () => {
  const names = [
    'A',
    'B',
    'C',
    'D',
    'E',
    'F',
    'G',
    'H',
    'I',
    'J',
    'K',
    'L',
    'M',
    'N',
    'O',
    'P',
    'Q',
    'R',
    'S',
    'T',
    'U',
    'V',
    'W',
    'X',
    'Y',
    'Z'
  ]
  // 生成5个随机字符
  return new Array(5)
    .fill('1')
    .reduce((pre, cur) => pre + names[Math.floor(Math.random() * names.length)], '')
}

// 生成随机手机号
const randomPhone = () => {
  return new Array(11).fill('1').reduce((pre, cur) => pre + Math.floor(Math.random() * 10), '')
}

export { randomName, randomPhone }
