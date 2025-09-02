import { _getUrlParamValue } from '@/utils'

const KWAI_CONFIG = {
  jhwl_kwai: '288748540169323'
  // 可以在这里添加更多渠道的快手像素 ID
}

const initKwai = pixelId => {
  // 检查是否为本地环境
  const isLocal = window.location.href.includes('localhost')
  if (isLocal || !pixelId) return

  // 快手 Pixel 初始化代码
  !(function (e, t) {
    function n(e) {
      return '[object Array]' === Object.prototype.toString.call(e)
    }
    function r(e, t, n) {
      var r = document.createElement('script')
      ;(r.type = 'text/javascript'),
        (r.async = !0),
        (r.src = t),
        (r.onerror = function () {
          r.onerror = null
          var t = document.createElement('script')
          ;(t.type = 'text/javascript'), (t.async = !0), (t.src = n)
          var o = document.getElementsByTagName('script')[0]
          o.parentNode.insertBefore(t, o)
        })
      var o = document.getElementsByTagName('script')[0]
      o.parentNode.insertBefore(r, o)
    }
    function o(e, t, r) {
      var o = {}
      if (n(e) && e.length > 0)
        for (var i = 0, a = e.length; i < a; i++) {
          var c = e[i]
          'string' == typeof c && (o[c] = !0)
        }
      else 'string' == typeof e && (o[e] = !0)
      var u = []
      if (n(t))
        for (var s = 0, f = t.length; s < f; s++) {
          var l = t[s]
          ;(r && o[l]) || (!r && !o[l]) || u.push(l)
        }
      return u
    }
    'object' != typeof e.kwaiq &&
      (function () {
        e.kwaiq || (e.kwaiq = [])
        var i = e.kwaiq
        if (!i.load) {
          if (i.invoked)
            return void (
              e.console &&
              console.error &&
              console.error('Kwai Pixel snippet included twice.')
            )
          ;(i.invoked = !0),
            (i.methods = [
              'track',
              'page',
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
              'disableCookie'
            ]),
            (i.setAndDefer = function (e, t) {
              e[t] = function () {
                e.push([t].concat(Array.prototype.slice.call(arguments, 0)))
              }
            })
          for (var a = 0; a < i.methods.length; a++) {
            var c = i.methods[a]
            i.setAndDefer(i, c)
          }
          ;(i.instance = function (e) {
            var t = i._i[e] || []
            for (var n = 0; n < i.methods.length; n++) {
              var r = i.methods[n]
              i.setAndDefer(t, r)
            }
            return t
          }),
            (i.load = function (e, n) {
              var o = 'https://s21-def.ap4r.com/kos/s101/nlav112572/pixel/events.js'
              ;(i._i = i._i || {}),
                (i._i[e] = []),
                (i._i[e]._u = o),
                (i._t = i._t || {}),
                (i._t[e] = +new Date()),
                (i._o = i._o || {}),
                (i._o[e] = n || {})
              var a = '?sdkid='.concat(e, '&lib=').concat('kwaiq')
              r(t, o + a, 'https://s21-def.ks-la.net/kos/s101/nlav112572/pixel/events.js' + a)
            })
        }
        !(function (e, t, n) {
          e.KwaiAnalyticsObject = n
          var r = (e[n] = e[n] || [])
          r.methods = [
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
            'disableCookie'
          ]
          var i = function (e, t) {
            e[t] = function () {
              for (var n = [], r = 0; r < arguments.length; r++) n[r] = arguments[r]
              var i = o([t], n, !0)
              e.push(i)
            }
          }
          r.methods.forEach(function (e) {
            i(r, e)
          }),
            (r.instance = function (e) {
              var t,
                n = (null === (t = r._i) || void 0 === t ? void 0 : t[e]) || []
              return (
                r.methods.forEach(function (e) {
                  i(n, e)
                }),
                n
              )
            }),
            (r.load = function (e, o) {
              var i = 'https://s21-def.ap4r.com/kos/s101/nlav112572/pixel/events.js'
              ;(r._i = r._i || {}),
                (r._i[e] = []),
                (r._i[e]._u = i),
                (r._t = r._t || {}),
                (r._t[e] = +new Date()),
                (r._o = r._o || {}),
                (r._o[e] = o || {})
              var a = '?sdkid='.concat(e, '&lib=').concat(n)
              ;(function (e, t, n) {
                var r = document.createElement('script')
                ;(r.type = 'text/javascript'),
                  (r.async = !0),
                  (r.src = t),
                  (r.onerror = function () {
                    r.onerror = null
                    var t = document.createElement('script')
                    ;(t.type = 'text/javascript'), (t.async = !0), (t.src = n)
                    var o = document.getElementsByTagName('script')[0]
                    o.parentNode.insertBefore(t, o)
                  })
                var o = document.getElementsByTagName('script')[0]
                o.parentNode.insertBefore(r, o)
              })(t, i + a, 'https://s21-def.ks-la.net/kos/s101/nlav112572/pixel/events.js' + a)
            })
        })(window, document, 'kwaiq')
      })()

    // 加载像素并初始化页面事件
    window.kwaiq.load(pixelId)
    window.kwaiq.page()
  })(window, document)
}

// 获取渠道代码并初始化快手像素
const init = () => {
  const channel =
    _getUrlParamValue('proChannelCode') ||
    _getUrlParamValue('channelCode') ||
    localStorage.getItem('uni-pro-channel-code') ||
    null
  const pixelId = KWAI_CONFIG[channel]

  if (pixelId) {
    console.log('Kwai Pixel initialized for channel:', channel, 'ID:', pixelId)
    initKwai(pixelId)
  } else {
    console.log('No Kwai Pixel configured for channel:', channel)
  }
}

// 导出工具函数，用于在其他组件中触发事件
export const trackKwaiEvent = (eventName, eventData = {}) => {
  const channel =
    _getUrlParamValue('proChannelCode') ||
    _getUrlParamValue('channelCode') ||
    localStorage.getItem('uni-pro-channel-code') ||
    null

  // 只有配置了快手像素的渠道才触发事件
  if (KWAI_CONFIG[channel] && window.kwaiq) {
    console.log('Kwai Event:', eventName, eventData)
    window.kwaiq.track(eventName, eventData)
  }
}

// 立即初始化
init()
