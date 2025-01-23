// export const ID_CONFIG = {
//   '003': '1120177999822067',
//   '005': '1591670548415601',
//   '008': '405683745939515',
//   '008_PAK': '1635314504066977',
//   '008_BRA': '605678592124551'
// }

// 获取渠道id
const isLocal = window.location.href.includes('localhost')
const urlParams = new URLSearchParams(window.location.search)
const tf = urlParams.get('tf') || localStorage.getItem('PROP_TF')
// const id = isLocal ? null : ID_CONFIG[tf]
const id = isLocal ? null : '1830919837672751'
id && localStorage.setItem('PROP_TF', tf)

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
  fbq('init', id)
}
