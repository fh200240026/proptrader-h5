// websoct
import { ref, watch, onBeforeUnmount } from 'vue'
// 最大链接次数
const maxConnectTimes = 5

export default function useWs({
  loading,
  useHeartSend = false,
  onOpen,
  onMessage,
  onClose,
  onError
}) {
  let lockReconnect = false
  let tt = null
  // 链接次数
  let connectTimes = 0
  const ws = ref(null)
  const wsUrl = ref(null)

  // 重连
  const reconnect = url => {
    if (lockReconnect) {
      return
    }
    console.log('reconnect', connectTimes, maxConnectTimes)
    if (connectTimes > maxConnectTimes) {
      connectTimes = 0
      ws.value?.close()
      console.log('ws连接失败，链接次数超过最大限制，请联系管理员')
      return
    }
    lockReconnect = true
    connectTimes += 1
    //没连接上会一直重连，设置延迟避免请求过多
    tt && clearTimeout(tt)
    tt = setTimeout(function () {
      initWs(url)
      lockReconnect = false
    }, 4000)
  }

  // 心跳检测
  const heartCheck = {
    timeout: 55000,
    timeoutObj: null,
    serverTimeoutObj: null,
    start: function () {
      console.log('heart start')
      this.timeoutObj && clearTimeout(this.timeoutObj)
      this.serverTimeoutObj && clearTimeout(this.serverTimeoutObj)
      this.timeoutObj = setTimeout(() => {
        console.log('heart end')
        // 每隔60秒没收到消息就会重连
        if (!useHeartSend) {
          ws.value?.close()
          reconnect(wsUrl.value || '')
        } else {
          // 发送心跳
          console.log('发送心跳', ws.value)
          ws.value?.send('{"type":"ping"}')
          // 计算答复的超时时间
          this.serverTimeoutObj = setTimeout(() => {
            ws.value?.close()
            console.log('答复超时', ws.value)
            reconnect(wsUrl.value || '')
          }, 10 * 1000)
        }
      }, this.timeout)
    },
    stop: function () {
      console.log('heart stop')
      this.timeoutObj && clearTimeout(this.timeoutObj)
      this.serverTimeoutObj && clearTimeout(this.serverTimeoutObj)
      this.timeoutObj = null
      this.serverTimeoutObj = null
    }
  }

  const initWs = async url => {
    wsUrl.value = url
    const s = new WebSocket(url)

    //   开始链接
    s.onopen = () => {
      console.log('ws connected')
      // 连接成功，清空重连次数
      // setConnectTimes(0);
      ws.value?.close()
      heartCheck.stop()
      heartCheck.start()
      ws.value = s
      onOpen?.()
    }

    s.onmessage = event => {
      // 处理接收到的消息
      // console.log('ws message', event.data);
      heartCheck.start()
      onMessage(event)
    }

    s.onclose = () => {
      console.log('ws disconnected')
      heartCheck?.stop()
      onClose?.()
    }

    s.onerror = () => {
      console.log('ws error')
      reconnect(url)
      onError?.()
    }
  }
  const func = () => {
    console.log('is-Hidden', document.hidden, wsUrl.value, ws.value)
    if (!document.hidden && ws.value.readyState !== 1 && wsUrl.value) {
      // 重连
      reconnect(wsUrl.value || '')
    }
  }

  const changeUrl = url => {
    wsUrl.value = url
  }

  // 浏览器切屏后，如果ws已经关闭，则重新链接
  watch([() => ws.value, () => wsUrl.value], () => {
    if (!ws.value || !wsUrl.value) return
    //   监听切屏
    document.removeEventListener('visibilitychange', func)
    console.log(loading)
    if (loading) return
    document.addEventListener('visibilitychange', func)
    return () => {
      document.removeEventListener('visibilitychange', func)
    }
  })

  onBeforeUnmount(() => {
    ws.value?.close()
  })

  return {
    ws,
    heartCheck,
    initWs,
    changeUrl
  }
}
