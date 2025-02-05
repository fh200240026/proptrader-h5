// 设置is_uni
const isUni = window.location.href.split('isUni=')[1]?.split?.('&')[0]?.split?.('#/')[0]
if (isUni) {
  localStorage.setItem('is-uni', 'true')
}

// 设置渠道
const proChannelCode =
  window.location.href.split('proChannelCode=')[1]?.split?.('&')[0]?.split?.('#/')[0] ||
  window.location.href.split('channelCode=')[1]?.split?.('&')[0]?.split?.('#/')[0]
if (proChannelCode) {
  localStorage.setItem('uni-pro-channel-code', proChannelCode)
}

// 设置adid
const adid = window.location.href.split('adid=')[1]?.split?.('&')[0]?.split?.('#/')[0]
if (adid) {
  localStorage.setItem('uni-adid', adid)
}

// 设置appsflyerid
const appsflyerid = window.location.href.split('appsflyerid=')[1]?.split?.('&')[0]?.split?.('#/')[0]
if (appsflyerid) {
  localStorage.setItem('uni-appsflyerid', appsflyerid)
}

// 设置app传过来的设备id
const deviceId = window.location.href.split('deviceId=')[1]?.split?.('&')[0]?.split?.('#/')[0]
if (deviceId) {
  localStorage.setItem('uni-deviceId', deviceId)
}

// 设置app传过来的版本ID，注册用
const versionId = window.location.href.split('versionId=')[1]?.split?.('&')[0]?.split?.('#/')[0]
if (versionId) {
  localStorage.setItem('uni-versionId', versionId)
}
