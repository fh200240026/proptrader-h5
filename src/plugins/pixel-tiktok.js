import { _getUrlParamValue } from '@/utils'

const TIKTOK_CONFIG = {
  jhwl_tk: 'D2MMNDRC77U067DPUB80'
  // 可以在这里添加更多渠道的 TikTok 像素 ID
}

const initTikTok = pixelId => {
  // 检查是否为本地环境
  const isLocal = window.location.href.includes('localhost')
  if (isLocal || !pixelId) return

  // TikTok Pixel 初始化代码
  !(function (w, d, t) {
    w.TiktokAnalyticsObject = t
    var ttq = (w[t] = w[t] || [])
    ;(ttq.methods = [
      'page',
      'track',
      'identify',
      'instances',
      'debug',
      'on',
      'off',
      'once',
      'ready',
      'alias',
      'group',
      'enableCookie',
      'disableCookie',
      'holdConsent',
      'revokeConsent',
      'grantConsent'
    ]),
      (ttq.setAndDefer = function (t, e) {
        t[e] = function () {
          t.push([e].concat(Array.prototype.slice.call(arguments, 0)))
        }
      })
    for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i])
    ;(ttq.instance = function (t) {
      for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++)
        ttq.setAndDefer(e, ttq.methods[n])
      return e
    }),
      (ttq.load = function (e, n) {
        var r = 'https://analytics.tiktok.com/i18n/pixel/events.js',
          o = n && n.partner
        ;(ttq._i = ttq._i || {}),
          (ttq._i[e] = []),
          (ttq._i[e]._u = r),
          (ttq._t = ttq._t || {}),
          (ttq._t[e] = +new Date()),
          (ttq._o = ttq._o || {}),
          (ttq._o[e] = n || {})
        n = document.createElement('script')
        ;(n.type = 'text/javascript'), (n.async = !0), (n.src = r + '?sdkid=' + e + '&lib=' + t)
        e = document.getElementsByTagName('script')[0]
        e.parentNode.insertBefore(n, e)
      })

    ttq.load(pixelId)
    ttq.page()
  })(window, document, 'ttq')
}

// 获取渠道代码并初始化 TikTok
const init = () => {
  const channel =
    _getUrlParamValue('proChannelCode') ||
    _getUrlParamValue('channelCode') ||
    localStorage.getItem('uni-pro-channel-code') ||
    null

  const pixelId = TIKTOK_CONFIG[channel]

  if (pixelId) {
    console.log('TikTok Pixel initialized for channel:', channel, 'ID:', pixelId)
    initTikTok(pixelId)
  } else {
    console.log('No TikTok Pixel configured for channel:', channel)
  }
}

// 导出工具函数，用于在其他组件中触发事件
export const trackTikTokEvent = (eventName, eventData = {}) => {
  const channel =
    _getUrlParamValue('proChannelCode') ||
    _getUrlParamValue('channelCode') ||
    localStorage.getItem('uni-pro-channel-code') ||
    null

  // 只有配置了 TikTok 的渠道才触发事件
  if (TIKTOK_CONFIG[channel] && window.ttq) {
    console.log('TikTok Event:', eventName, eventData)
    window.ttq.track(eventName, eventData)
  }
}

// 立即初始化
init()
