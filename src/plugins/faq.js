import { _getUrlParamValue } from '@/utils'

// export const ID_CONFIG = {
//   // hiya: '966785864966707',
//   // hiya_pwa: '3668505873448459',
//   // hiya_pk: '544726658071762',
//   // hiya_ind: '673278798608871',
//   // hiya_tha: '1001584898497720',
//   // cyberads_app: '594501863497731',
//   // firemobo: '1857640194977883',
//   // Ahajoy: '1291212495501719',
//   // iplayable: '961133495732294',
//   // iplayable_ind: '944106247833689',
//   // hiya_app_ind: '1181152143660871',
//   // mf: '9504511069610324',
//   // mf_ind: '1193922335421335',
//   // iplayable_tha: '1152583722986471',
//   myr_fb: '1229161818862338',
//   dt001: '1385590922718703',
//   dt005: '1591670548415601',
//   xk_pwa: '1301295758083429',
//   dt015_pk: '988778856579774',
//   dt015_ng: '1094192598709900',
//   dt012_pk: '1112750324043096',
//   dt01325005_pk: '727471846413220',
//   dt01311830_pk: '1800821310833321',
//   dt01397473_ng: '1275461937545077',
//   dt01351553_ng: '727471846413220',
//   dt007_pk: '2441346659562974',
//   dt007_ng: '1057492639526073',
//   yojoy: '1414325279650359',
//   dt012_ng: '3430097770465568'
// }

const init = ID_CONFIG => {
  // 获取是否APP的id
  const isLocal = window.location.href.includes('localhost')
  // const isAPP = _getUrlParamValue('isUni') || localStorage.getItem('is-uni') // 是否是app
  const channel =
    _getUrlParamValue('proChannelCode') ||
    _getUrlParamValue('channelCode') ||
    localStorage.getItem('uni-pro-channel-code') ||
    null // 渠道
  const id = isLocal ? null : ID_CONFIG[channel]

  !(function (f, b, e, v, n, t, s) {
    if (f.fbq || !id) return
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments)
    }
    if (!f._fbq) f._fbq = n
    n.push = n
    n.loaded = !0
    n.version = '2.0'
    n.queue = []
    t = b.createElement(e)
    t.async = !0
    t.src = v
    s = b.getElementsByTagName(e)[0]
    s.parentNode.insertBefore(t, s)
  })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js')

  !(function () {
    if (document.getElementById('ad-img') || !id) return
    const s = document.createElement('noscript')
    const img = document.createElement('img')
    img.id = 'ad-img'
    img.width = 1
    img.height = 1
    img.style.display = 'none'
    img.src = `https://www.facebook.com/tr?id=${id}&ev=PageView&noscript=1`
    s.appendChild(img)
    document.body.appendChild(s)
  })(document)

  if (id) {
    window.fbq && window.fbq('init', id)
  }
}

fetch((import.meta.env.VITE_API_BASE_URL || '/api/') + 'fbPixelList', {
  method: 'GET',
  headers: {
    'content-type': 'application/json'
  }
}).then(res => {
  res.json().then(data => {
    console.log(1111, data)
    if (data.code !== '0000') return
    const ID_CONFIG = {}
    data.data.forEach(item => {
      ID_CONFIG[item.channelCode] = item.fbId
    })
    init(ID_CONFIG)
  })
})
