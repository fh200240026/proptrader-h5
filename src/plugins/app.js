import { _getUrlParamValue } from '@/utils'

// 设置is_uni
const isUni = _getUrlParamValue('isUni')
if (isUni) {
  localStorage.setItem('is-uni', 'true')
}

// 设置渠道
const proChannelCode = _getUrlParamValue('proChannelCode') || _getUrlParamValue('channelCode')
if (proChannelCode) {
  localStorage.setItem('uni-pro-channel-code', proChannelCode)
}

// 设置adid
const adid = _getUrlParamValue('adid')
if (adid) {
  localStorage.setItem('uni-adid', adid)
}

// 设置appsflyerid
const appsflyerid = _getUrlParamValue('appsflyerid')
if (appsflyerid) {
  localStorage.setItem('uni-appsflyerid', appsflyerid)
}

// 设置app传过来的设备id
const deviceId = _getUrlParamValue('deviceId')
if (deviceId) {
  localStorage.setItem('uni-deviceId', deviceId)
}

// 设置app传过来的版本ID，注册用
const versionId = _getUrlParamValue('version')
if (versionId) {
  localStorage.setItem('uni-versionId', versionId)
}

// 设置app传过来的包名，注册用
const packageName = _getUrlParamValue('packageName')
if (packageName) {
  localStorage.setItem('uni-packageName', packageName)
}

// 设置appurl上的referrer
const referrer = _getUrlParamValue('referrer')
if (referrer) {
  localStorage.setItem('uni-referrer', referrer)
}
