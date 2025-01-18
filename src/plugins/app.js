// 设置is_uni
const isUni = window.location.search.split('isUni=')[1]?.split?.('&')[0]
if (isUni) {
  localStorage.setItem('is-uni', 'true')
} else {
  localStorage.removeItem('is-uni')
}

// 设置渠道
const proChannelCode = window.location.search.split('proChannelCode=')[1]?.split?.('&')[0]
if (proChannelCode) {
  localStorage.setItem('uni-pro-channel-code', proChannelCode)
} else {
  localStorage.removeItem('uni-proChannel-code')
}

// 设置adid
const adid = window.location.search.split('adid=')[1]?.split?.('&')[0]
if (adid) {
  localStorage.setItem('uni-adid', adid)
} else {
  localStorage.removeItem('uni-proChannel-code')
}
