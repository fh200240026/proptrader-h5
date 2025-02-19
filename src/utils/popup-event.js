import { POPUP_EVENTS } from '@/constants/enums'

// 事件监听器集合
const listeners = new Map()

// 弹窗关闭事件名称
export const POPUP_CLOSED_EVENT = 'popup-closed'

/**
 * 触发弹窗事件
 * @param {string} eventName - 事件名称
 * @param {*} data - 事件数据
 */
export const triggerPopup = (eventName, data) => {
  console.log('Triggering popup event:', eventName, data)
  window.dispatchEvent(new CustomEvent(eventName, { detail: data }))
}

/**
 * 触发弹窗关闭事件
 */
export const triggerPopupClosed = () => {
  console.log('Triggering popup closed event')
  window.dispatchEvent(new CustomEvent(POPUP_CLOSED_EVENT))
}

/**
 * 添加弹窗事件监听
 * @param {string} eventName - 事件名称
 * @param {Function} callback - 回调函数
 */
export const addPopupListener = (eventName, callback) => {
  // 如果已经存在相同的回调,先移除
  removePopupListener(eventName, callback)

  // 创建新的监听器
  const listener = event => {
    console.log('Popup event received:', eventName, event.detail)
    callback(event.detail)
  }

  // 保存监听器引用
  if (!listeners.has(eventName)) {
    listeners.set(eventName, new Map())
  }
  listeners.get(eventName).set(callback, listener)

  // 添加事件监听
  window.addEventListener(eventName, listener)
}

/**
 * 移除弹窗事件监听
 * @param {string} eventName - 事件名称
 * @param {Function} callback - 回调函数
 */
export const removePopupListener = (eventName, callback) => {
  const eventListeners = listeners.get(eventName)
  if (eventListeners) {
    const listener = eventListeners.get(callback)
    if (listener) {
      window.removeEventListener(eventName, listener)
      eventListeners.delete(callback)
    }
    if (eventListeners.size === 0) {
      listeners.delete(eventName)
    }
  }
}
