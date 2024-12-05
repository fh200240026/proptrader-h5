// 模拟网络延迟
const _delay = ms => new Promise(resolve => setTimeout(resolve, ms))

export { _delay }
